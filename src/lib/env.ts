import "server-only";
import { siteConfig } from "@/config/site";

/**
 * Reads an env var and treats empty values and unfilled placeholders such as
 * "[CFX_CODE]" as missing.
 */
function read(name: string): string {
  const v = (process.env[name] ?? "").trim();
  if (!v || /^\[.*\]$/.test(v)) return "";
  return v;
}

export const env = {
  get cfxCode() {
    // Accept a bare code ("abc123") or a full "cfx.re/join/abc123" link.
    // Falls back to the official code in siteConfig unless SERVER_IP is set.
    const fromEnv = read("CFX_CODE").replace(/^.*cfx\.re\/join\//i, "").replace(/\/+$/, "");
    if (fromEnv) return fromEnv;
    if (read("MOCK_DATA") === "1") return "";
    return read("SERVER_IP") ? "" : siteConfig.defaultCfxCode;
  },
  get serverIp() {
    return read("SERVER_IP").replace(/^https?:\/\//i, "").replace(/\/+$/, "");
  },
  /** MOCK_DATA=1 forces demo data everywhere (local preview without network). */
  get mock() {
    return read("MOCK_DATA") === "1";
  },
  get kickClientId() {
    return read("KICK_CLIENT_ID");
  },
  /** Server-only. Never import env.ts from a client component. */
  get kickClientSecret() {
    return read("KICK_CLIENT_SECRET");
  },
};
