import { Gamepad2 } from "lucide-react";

export function Header() {
  return (
    <header className="py-4 px-4 md:px-6 border-b sticky top-0 bg-background/80 backdrop-blur-sm z-10">
      <div className="container mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Gamepad2 className="h-7 w-7 text-primary" />
          <h1 className="text-2xl font-bold font-headline tracking-tighter">
            Ragdoll Rumble
          </h1>
        </div>
      </div>
    </header>
  );
}
