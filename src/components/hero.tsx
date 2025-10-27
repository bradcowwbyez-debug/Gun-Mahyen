"use client";

import { Button } from "@/components/ui/button";

export function Hero() {
  const handlePlayNowClick = () => {
    const modesSection = document.getElementById("modes");
    if (modesSection) {
      modesSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleLearnMoreClick = () => {
    const featuresSection = document.getElementById("features");
    if (featuresSection) {
      featuresSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="py-20 md:py-32 bg-card border-b">
      <div className="container mx-auto text-center px-4">
        <h2 className="text-4xl md:text-6xl font-bold font-headline tracking-tighter text-primary">
          Embrace the Chaos
        </h2>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          A 2D mobile shooter where physics-driven mayhem reigns supreme. Use powerful, high-recoil weapons and a dynamic environment to blast your opponents off the stage!
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Button size="lg" className="font-bold" onClick={handlePlayNowClick}>
            Play Now
          </Button>
          <Button size="lg" variant="outline" className="font-bold" onClick={handleLearnMoreClick}>
            Learn More
          </Button>
        </div>
      </div>
    </section>
  );
}
