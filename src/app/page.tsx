import { HomeHero } from "@/components/HomeHero";
import { ServerStatusCard } from "@/components/ServerStatusCard";

export default function HomePage() {
  return (
    <section className="container-x grid items-center gap-10 py-12 sm:py-20 lg:grid-cols-[1.1fr_1fr]">
      <HomeHero />
      <ServerStatusCard />
    </section>
  );
}
