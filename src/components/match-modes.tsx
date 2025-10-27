import { Button } from "@/components/ui/button";
import { Users } from "lucide-react";

export function MatchModes() {
  return (
    <section id="modes" className="py-20 md:py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <Users className="h-12 w-12 mx-auto text-primary" />
          <h2 className="mt-6 text-3xl md:text-4xl font-bold font-headline">Player vs. Player</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Think you've mastered the chaos? Challenge your friends in frantic player vs. player battle royale matches. Be the last one standing on the platform to claim victory!
          </p>
          <div className="mt-8">
            <Button size="lg" className="font-bold">
              <Users className="mr-2" />
              Connect with Friends
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
