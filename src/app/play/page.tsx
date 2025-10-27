'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useState, useEffect, useRef } from 'react';
import { Pause, Play, RotateCw } from 'lucide-react';

const PLAYER_SPEED = 5;

export default function PlayPage() {
  const [position, setPosition] = useState({ x: 0 });
  const [isPaused, setIsPaused] = useState(false);
  const keys = useRef<{ [key: string]: boolean }>({});
  const gameLoopRef = useRef<number>();

  const resetGame = () => {
    setPosition({ x: 0 });
    setIsPaused(false);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsPaused(prev => !prev);
      }
      keys.current[e.key.toLowerCase()] = true;
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      keys.current[e.key.toLowerCase()] = false;
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    const gameLoop = () => {
      if (!isPaused) {
        setPosition(prevPosition => {
          let newX = prevPosition.x;
          if (keys.current['a'] || keys.current['arrowleft']) {
            newX -= PLAYER_SPEED;
          }
          if (keys.current['d'] || keys.current['arrowright']) {
            newX += PLAYER_SPEED;
          }
          return { x: newX };
        });
      }
      gameLoopRef.current = requestAnimationFrame(gameLoop);
    };

    gameLoop();

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      if (gameLoopRef.current) {
        cancelAnimationFrame(gameLoopRef.current);
      }
    };
  }, [isPaused]);

  return (
    <div
      className="relative flex flex-col items-center justify-center min-h-screen text-white overflow-hidden"
      style={{
        backgroundImage: "url('/background.jpg')",
        backgroundSize: 'cover',
        backgroundPosition: `${-position.x * 0.1}px center`,
        backgroundRepeat: 'repeat-x',
      }}
    >
      <div className="absolute top-4 right-4 z-30">
        <Button variant="outline" size="icon" onClick={() => setIsPaused(true)}>
          <Pause className="h-6 w-6" />
        </Button>
      </div>

      {isPaused && (
        <div className="absolute inset-0 bg-black/70 flex flex-col items-center justify-center z-50">
          <div className="bg-card p-8 rounded-lg text-card-foreground text-center">
            <h2 className="text-4xl font-headline mb-6">Pausa</h2>
            <div className="flex flex-col gap-4">
              <Button onClick={() => setIsPaused(false)} size="lg">
                <Play className="mr-2" />
                Reanudar
              </Button>
              <Button onClick={resetGame} variant="secondary" size="lg">
                 <RotateCw className="mr-2" />
                Reiniciar
              </Button>
              <Link href="/">
                <Button variant="outline" size="lg" className="w-full">Volver al Inicio</Button>
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Plataforma del juego */}
      <div
        className="absolute bottom-0 left-0 w-full h-24"
        style={{
          backgroundImage: "url('/platform.jpg')",
          backgroundRepeat: 'repeat-x',
          backgroundSize: 'auto 100%',
          backgroundPosition: `${-position.x}px 0`,
        }}
      />
      
      {/* Personaje Modular */}
      <div
        className="absolute bottom-24 z-10"
        style={{ 
            left: '50%', 
            transform: `translateX(-50%)`,
            width: '60px',
            height: '110px',
        }}
      >
        {/* Piernas */}
        <div className="absolute bottom-0 left-1/2 -translate-x-[60%] w-3 h-12 bg-primary/80 rounded-full" />
        <div className="absolute bottom-0 left-1/2 -translate-x-[40%] w-3 h-12 bg-primary/80 rounded-full" />
        {/* Torso */}
        <div className="absolute top-7 left-1/2 -translate-x-1/2 w-10 h-14 bg-primary rounded-md" />
        {/* Brazos */}
        <div className="absolute top-8 left-1/2 -translate-x-[120%] w-3 h-12 bg-primary/80 rounded-full" />
        <div className="absolute top-8 left-1/2 -translate-x-[-20%] w-3 h-12 bg-primary/80 rounded-full" />
        {/* Cabeza */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-8 bg-primary rounded-full">
            {/* Ojo/Visor */}
            <div className="absolute top-1/2 -translate-y-1/2 right-1 w-4 h-2 bg-black rounded-sm" />
        </div>
      </div>


      {/* Controles Virtuales */}
      <div className="absolute bottom-10 left-4 z-20 flex h-24 w-48">
        <div 
          className="w-1/2 h-full bg-black/30 rounded-l-full flex items-center justify-center"
          onTouchStart={() => keys.current['a'] = true}
          onTouchEnd={() => keys.current['a'] = false}
        >
          <div className="w-12 h-12 bg-white/40 rounded-full opacity-50"></div>
        </div>
         <div 
          className="w-1/2 h-full bg-black/30 rounded-r-full flex items-center justify-center"
          onTouchStart={() => keys.current['d'] = true}
          onTouchEnd={() => keys.current['d'] = false}
        >
          <div className="w-12 h-12 bg-white/40 rounded-full opacity-50"></div>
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
