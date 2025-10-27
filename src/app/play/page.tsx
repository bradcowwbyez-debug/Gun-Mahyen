import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function PlayPage() {
  return (
    <div
      className="relative flex flex-col items-center justify-center min-h-screen text-white overflow-hidden"
      style={{
        backgroundImage: "url('/background.jpg')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      <div className="absolute top-8 text-center bg-black/50 p-8 rounded-lg z-10">
        <h1 className="text-4xl font-bold font-headline">Escena del Juego 2D</h1>
        <p className="mt-2 mb-4 text-muted-foreground">Aquí es donde se renderizaría el juego 2D.</p>
        <Link href="/">
          <Button variant="outline">Volver al Inicio</Button>
        </Link>
      </div>

      {/* Plataforma del juego */}
      <div
        className="absolute bottom-0 left-0 w-full h-24"
        style={{
          backgroundImage: "url('/platform.jpg')",
          backgroundRepeat: 'repeat-x',
          backgroundSize: 'auto 100%',
        }}
      />
    </div>
  );
}
