import { connection } from "next/server";
import { siteConfig } from "@/config/site";
import { cacheHeaders } from "@/lib/cache";
import { getStreamers } from "@/lib/kick";

export async function GET() {
  await connection();
  const data = await getStreamers();
  return Response.json(data, { headers: cacheHeaders(siteConfig.cacheTtl.streamers) });
}
