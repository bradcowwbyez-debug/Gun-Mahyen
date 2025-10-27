import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function PlayPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-black text-white">
      <div className="text-center">
        <h1 className="text-4xl font-bold font-headline">Escena del Juego 2D</h1>
        <p className="mb-8 text-muted-foreground">Aquí es donde se renderizaría el juego 2D.</p>
        <Link href="/">
          <Button variant="outline">Volver al Inicio</Button>
        </Link>
      </div>
    </div>
  );
}
