import type { Metadata } from "next";
import { StreamersHeader } from "@/components/StreamersHeader";
import { StreamersView } from "@/components/StreamersView";

export const metadata: Metadata = { title: "الستريمرز | Streamers" };

export default function StreamersPage() {
  return (
    <>
      <StreamersHeader />
      <section className="container-x py-10 sm:py-14">
        <StreamersView />
      </section>
    </>
  );
}
