import type { Metadata } from "next";
import { StreamersHeader } from "@/components/StreamersHeader";
import { StreamersView } from "@/components/StreamersView";

export const metadata: Metadata = { title: "Streamers | الستريمرز" };

export default function StreamersPage() {
  return (
    <section className="container-x py-12 sm:py-16">
      <StreamersHeader />
      <StreamersView />
    </section>
  );
}
