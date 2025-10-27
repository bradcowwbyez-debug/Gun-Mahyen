import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";

const arenas = [
  {
    name: "The Factory",
    description: "A multi-level industrial complex with hazardous conveyor belts and crushers.",
    imageId: "arena-1"
  },
  {
    name: "Orbital Station",
    description: "Battle in zero-gravity. Use explosions and recoil to navigate between floating platforms.",
    imageId: "arena-2"
  },
  {
    name: "Volcanic Core",
    description: "A dangerous arena with rising lava and unstable ground that crumbles away.",
    imageId: "arena-3"
  }
];

export function ArenaShowcase() {
  const imageMap = new Map(PlaceHolderImages.map(img => [img.id, img]));
  
  return (
    <section id="arenas" className="py-20 md:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">Battle Arenas</h2>
          <p className="mt-2 text-lg text-muted-foreground">Dynamic stages where the environment is another weapon.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {arenas.map((arena, index) => {
            const image = imageMap.get(arena.imageId);
            return (
              <Card key={index} className="overflow-hidden group">
                {image && (
                  <CardHeader className="p-0 overflow-hidden">
                    <Image
                      src={image.imageUrl}
                      alt={image.description}
                      data-ai-hint={image.imageHint}
                      width={600}
                      height={400}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </CardHeader>
                )}
                <CardContent className="p-6">
                  <CardTitle className="font-headline">{arena.name}</CardTitle>
                  <p className="mt-2 text-muted-foreground">{arena.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  );
}
