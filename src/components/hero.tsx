import { Button } from "@/components/ui/button";

export function Hero() {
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
          <Button size="lg" className="font-bold">
            Play Now
          </Button>
          <Button size="lg" variant="outline" className="font-bold">
            Learn More
          </Button>
        </div>
      </div>
    </section>
  );
}
