import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Features } from "@/components/features";
import { WeaponShowcase } from "@/components/weapon-showcase";
import { ArenaShowcase } from "@/components/arena-showcase";
import { AiOpponentGenerator } from "@/components/ai-opponent-generator";
import { MatchModes } from "@/components/match-modes";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <Hero />
        <Features />
        <WeaponShowcase />
        <ArenaShowcase />
        <AiOpponentGenerator />
        <MatchModes />
      </main>
      <Footer />
    </div>
  );
}
