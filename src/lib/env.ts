import "server-only";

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
    return read("CFX_CODE").replace(/^.*cfx\.re\/join\//i, "").replace(/\/+$/, "");
  },
  get serverIp() {
    return read("SERVER_IP").replace(/^https?:\/\//i, "").replace(/\/+$/, "");
  },
  get kickClientId() {
    return read("KICK_CLIENT_ID");
  },
  /** Server-only. Never import env.ts from a client component. */
  get kickClientSecret() {
    return read("KICK_CLIENT_SECRET");
  },
};
