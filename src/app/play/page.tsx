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
      <div className="absolute top-8 text-center bg-black/50 p-4 rounded-lg z-10">
        <h1 className="text-3xl font-bold font-headline">Escena del Juego 2D</h1>
        <p className="mt-2 mb-4 text-sm text-muted-foreground">Aquí es donde se renderizaría el juego 2D.</p>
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
      
      {/* Personaje */}
      <div
        className="absolute bottom-24 w-12 h-20 bg-primary rounded-t-md z-10"
        style={{ left: '50%', transform: 'translateX(-50%)' }}
      />

      {/* Controles Virtuales */}
      <div className="absolute bottom-10 left-10 z-20">
        <div className="w-24 h-24 bg-black/30 rounded-full flex items-center justify-center">
          <div className="w-12 h-12 bg-white/40 rounded-full"></div>
        </div>
      </div>
      <div className="absolute bottom-10 right-10 z-20">
        <div className="w-24 h-24 bg-black/30 rounded-full flex items-center justify-center">
          <div className="w-12 h-12 bg-white/40 rounded-full"></div>
        </div>
      </div>
    </div>
  );
}
