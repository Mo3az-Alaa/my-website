"use client";

import { createContext, useContext } from "react";
import { siteConfig } from "@/config/site";
import type { ServerStatus } from "@/lib/types";
import { usePolling } from "./usePolling";

type Ctx = { status: ServerStatus | null; loading: boolean; error: boolean };

const ServerStatusContext = createContext<Ctx>({ status: null, loading: true, error: false });

/** One shared poll of /api/server for the navbar pill and the home card. */
export function ServerStatusProvider({ children }: { children: React.ReactNode }) {
  const { data, loading, error } = usePolling<ServerStatus>("/api/server", siteConfig.refresh.server);
  return <ServerStatusContext.Provider value={{ status: data, loading, error }}>{children}</ServerStatusContext.Provider>;
}

export function useServerStatus(): Ctx {
  return useContext(ServerStatusContext);
}
