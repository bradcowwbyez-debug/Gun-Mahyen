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
  const playerRef = useRef<HTMLDivElement>(null);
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

          if (playerRef.current) {
            const playerWidth = playerRef.current.offsetWidth;
            const screenWidth = window.innerWidth;
            const minX = -screenWidth / 2 + playerWidth / 2;
            const maxX = screenWidth / 2 - playerWidth / 2;
            newX = Math.max(minX, Math.min(newX, maxX));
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
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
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
        }}
      />
      
      {/* Personaje */}
      <div
        ref={playerRef}
        className="absolute bottom-24 w-12 h-20 bg-primary rounded-t-md z-10"
        style={{ 
            left: '50%', 
            transform: `translateX(-50%) translateX(${position.x}px)` 
        }}
      />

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
