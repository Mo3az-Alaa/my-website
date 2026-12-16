export type ServerStatus = {
  online: boolean;
  clients: number;
  maxClients: number;
  hostname: string;
  /** fivem:// deep link, or null when nothing is configured */
  connectUrl: string | null;
  /** Text for F8 console, e.g. "connect cfx.re/join/abc123" */
  connectCommand: string | null;
  source: "cfx" | "direct" | "mock" | "none";
  /** Why the server is shown offline (upstream error, for diagnostics). */
  reason?: string;
  updatedAt: string;
};

export type StreamStatus = "live" | "offline" | "unknown";

export type Streamer = {
  slug: string;
  displayName: string;
  url: string;
  avatar: string | null;
  /** Channel banner (used as card background when offline) */
  banner: string | null;
  status: StreamStatus;
  title: string | null;
  viewers: number;
  category: string | null;
  thumbnail: string | null;
  /** Live AND title contains a KAYAN keyword */
  inKayan: boolean;
};

export type StreamersResponse = {
  source: "kick" | "mock" | "error";
  streamers: Streamer[];
  liveCount: number;
  kayanLiveCount: number;
  updatedAt: string;
};
