import "server-only";
import { siteConfig } from "@/config/site";
import { cached, fetchWithTimeout } from "./cache";
import { env } from "./env";
import type { ServerStatus } from "./types";

const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36";

/** Official Cfx.re server-list endpoints (the second is the newer host behind the same API). */
const CFX_ENDPOINTS = [
  "https://servers-frontend.fivem.net/api/servers/single/",
  "https://frontend.cfx-services.net/api/servers/single/",
];

/** Strip FiveM ^0-^9 colour codes (and stray ~x~ RedM style tags). */
export function stripColorCodes(input: string): string {
  return input
    .replace(/\^[0-9]/g, "")
    .replace(/~[a-zA-Z]~/g, "")
    .replace(/\s{2,}/g, " ")
    .trim();
}

function num(v: unknown, fallback = 0): number {
  const n = typeof v === "string" ? parseInt(v, 10) : typeof v === "number" ? v : NaN;
  return Number.isFinite(n) ? n : fallback;
}

function connectInfo(): Pick<ServerStatus, "connectUrl" | "connectCommand"> {
  const code = env.cfxCode;
  if (code) {
    return {
      connectUrl: `fivem://connect/cfx.re/join/${code}`,
      connectCommand: `connect cfx.re/join/${code}`,
    };
  }
  const ip = env.serverIp;
  if (ip) return { connectUrl: `fivem://connect/${ip}`, connectCommand: `connect ${ip}` };
  return { connectUrl: null, connectCommand: null };
}

function offline(source: ServerStatus["source"], reason?: string): ServerStatus {
  return {
    reason,
    online: false,
    clients: 0,
    maxClients: 0,
    hostname: siteConfig.name,
    source,
    updatedAt: new Date().toISOString(),
    ...connectInfo(),
  };
}

async function fromCfx(code: string): Promise<ServerStatus> {
  const errors: string[] = [];
  for (const base of CFX_ENDPOINTS) {
    try {
      const res = await fetchWithTimeout(
        base + encodeURIComponent(code),
        { headers: { "User-Agent": UA, Accept: "application/json" } },
        siteConfig.upstreamTimeoutMs,
      );
      if (!res.ok) throw new Error(`${new URL(base).host} ${res.status}`);
      const json = await res.json();
      const d = json?.Data;
      if (!d) throw new Error(`${new URL(base).host} no Data`);
      return {
        online: true,
        clients: num(d.clients, Array.isArray(d.players) ? d.players.length : 0),
        maxClients: num(d.sv_maxclients, num(d.vars?.sv_maxClients)),
        hostname: stripColorCodes(String(d.hostname ?? d.vars?.sv_projectName ?? siteConfig.name)),
        source: "cfx",
        updatedAt: new Date().toISOString(),
        ...connectInfo(),
      };
    } catch (err) {
      errors.push((err as Error).name === "AbortError" ? `${new URL(base).host} timeout` : (err as Error).message);
    }
  }
  throw new Error(errors.join("; "));
}

async function fromDirect(ip: string): Promise<ServerStatus> {
  const t = siteConfig.upstreamTimeoutMs;
  const [infoRes, playersRes] = await Promise.all([
    fetchWithTimeout(`http://${ip}/info.json`, { headers: { "User-Agent": UA } }, t),
    fetchWithTimeout(`http://${ip}/players.json`, { headers: { "User-Agent": UA } }, t),
  ]);
  if (!infoRes.ok || !playersRes.ok) throw new Error(`direct ${infoRes.status}/${playersRes.status}`);
  const info = await infoRes.json();
  const players = await playersRes.json();
  const vars = info?.vars ?? {};
  return {
    online: true,
    clients: Array.isArray(players) ? players.length : 0,
    maxClients: num(vars.sv_maxClients ?? vars.sv_maxclients),
    hostname: stripColorCodes(String(vars.sv_projectName ?? vars.sv_hostname ?? info?.hostname ?? siteConfig.name)),
    source: "direct",
    updatedAt: new Date().toISOString(),
    ...connectInfo(),
  };
}

/** Mock data used when neither CFX_CODE nor SERVER_IP is configured. */
function mock(): ServerStatus {
  const max = 200;
  const minute = Math.floor(Date.now() / 30_000);
  const clients = 60 + ((minute * 37) % 55);
  return {
    online: true,
    clients,
    maxClients: max,
    hostname: stripColorCodes("^3KAYAN ^7CFW ^3| ^7Serious Roleplay"),
    source: "mock",
    updatedAt: new Date().toISOString(),
    connectUrl: `fivem://connect/cfx.re/join/${siteConfig.defaultCfxCode}`,
    connectCommand: `connect cfx.re/join/${siteConfig.defaultCfxCode}`,
  };
}

export async function getServerStatus(): Promise<ServerStatus> {
  return cached("server-status", siteConfig.cacheTtl.server, async () => {
    const code = env.cfxCode;
    const ip = env.serverIp;
    if (env.mock || (!code && !ip)) return mock();
    if (code) {
      try {
        return await fromCfx(code);
      } catch (err) {
        console.warn("[server-status] cfx lookup failed:", (err as Error).message);
        if (!ip) return offline("cfx", (err as Error).message);
      }
    }
    // CFX_CODE empty (or cfx lookup failed and SERVER_IP is set) → direct query.
    try {
      return await fromDirect(ip);
    } catch (err) {
      console.warn("[server-status] direct query failed:", (err as Error).message);
      return offline("direct", (err as Error).message);
    }
  });
}
