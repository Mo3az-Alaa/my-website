import { connection } from "next/server";
import { siteConfig } from "@/config/site";
import { cacheHeaders } from "@/lib/cache";
import { getServerStatus } from "@/lib/fivem";

export async function GET() {
  await connection(); // always evaluate at request time (never prerendered at build)
  const status = await getServerStatus();
  return Response.json(status, { headers: cacheHeaders(siteConfig.cacheTtl.server) });
}
