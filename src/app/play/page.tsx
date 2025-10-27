'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useState, useEffect, useRef } from 'react';

const PLAYER_SPEED = 5;
const PLATFORM_HEIGHT = 96; // 24 * 4 = 96px

export default function PlayPage() {
  const [position, setPosition] = useState({ x: 0 });
  const keys = useRef<{ [key: string]: boolean }>({});
  const playerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      keys.current[e.key.toLowerCase()] = true;
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      keys.current[e.key.toLowerCase()] = false;
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    let animationFrameId: number;

    const gameLoop = () => {
      setPosition(prevPosition => {
        let newX = prevPosition.x;
        if (keys.current['a'] || keys.current['arrowleft']) {
          newX -= PLAYER_SPEED;
        }
        if (keys.current['d'] || keys.current['arrowright']) {
          newX += PLAYER_SPEED;
        }

        // Limitar el movimiento a los bordes de la pantalla
        if (playerRef.current) {
            const playerWidth = playerRef.current.offsetWidth;
            const screenWidth = window.innerWidth;
            const minX = -screenWidth / 2 + playerWidth / 2;
            const maxX = screenWidth / 2 - playerWidth / 2;
            newX = Math.max(minX, Math.min(newX, maxX));
        }

        return { x: newX };
      });
      animationFrameId = requestAnimationFrame(gameLoop);
    };

    gameLoop();

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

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
        <p className="mt-2 mb-4 text-sm text-muted-foreground">Usa las teclas A/D o las flechas para moverte.</p>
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
        ref={playerRef}
        className="absolute bottom-24 w-12 h-20 bg-primary rounded-t-md z-10"
        style={{ 
            left: '50%', 
            transform: `translateX(-50%) translateX(${position.x}px)` 
        }}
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
