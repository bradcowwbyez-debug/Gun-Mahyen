import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { JoystickIcon, RagdollIcon, WeaponIcon, ArenaIcon } from "@/components/icons";

const features = [
  {
    icon: <JoystickIcon className="h-10 w-10 text-accent" />,
    title: "Dual-Stick Controls",
    description: "Experience fluid movement and precise 360° aiming, designed for competitive mobile play.",
  },
  {
    icon: <RagdollIcon className="h-10 w-10 text-accent" />,
    title: "Realistic Physics Engine",
    description: "Every shot counts. Watch characters react with hilarious ragdoll physics, and use weapon recoil to your advantage.",
  },
  {
    icon: <WeaponIcon className="h-10 w-10 text-accent" />,
    title: "Explosive Weapon System",
    description: "Master a variety of weapons with unique ballistics and powerful recoil that can send you flying.",
  },
  {
    icon: <ArenaIcon className="h-10 w-10 text-accent" />,
    title: "Interactive Platform Arenas",
    description: "Battle across dynamic arenas with destructible elements. Use the environment to knock out your foes.",
  },
];

export function Features() {
  return (
    <section id="features" className="py-20 md:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">Core Gameplay</h2>
          <p className="mt-2 text-lg text-muted-foreground">The pillars of our chaotic combat experience.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="bg-card border-primary/20 hover:border-primary/50 transition-colors duration-300 hover:shadow-lg hover:shadow-primary/10">
              <CardHeader>
                <div className="mb-4">{feature.icon}</div>
                <CardTitle className="font-headline">{feature.title}</CardTitle>
                <CardDescription className="pt-2">{feature.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
