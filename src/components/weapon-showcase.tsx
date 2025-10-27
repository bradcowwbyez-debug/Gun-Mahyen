import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";

const weapons = [
  {
    name: "The Recoiler",
    description: "A shotgun so powerful, its recoil can be used for rocket jumps. Devastating up close.",
    imageId: "weapon-1"
  },
  {
    name: "Sky Painter",
    description: "Launches a slow, heavy rocket that creates a huge explosion. Perfect for area denial.",
    imageId: "weapon-2"
  },
  {
    name: "The Pummeler",
    description: "A rapid-fire rifle with increasing recoil. The longer you fire, the wilder it gets.",
    imageId: "weapon-3"
  }
];

export function WeaponShowcase() {
  const imageMap = new Map(PlaceHolderImages.map(img => [img.id, img]));

  return (
    <section id="weapons" className="py-20 md:py-24 bg-card border-b">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">Armory</h2>
          <p className="mt-2 text-lg text-muted-foreground">Wield weapons with personality and a serious kick.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {weapons.map((weapon, index) => {
            const image = imageMap.get(weapon.imageId);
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
                  <CardTitle className="font-headline">{weapon.name}</CardTitle>
                  <p className="mt-2 text-muted-foreground">{weapon.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  );
}
