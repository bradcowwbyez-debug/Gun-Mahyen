'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useState, useEffect, useRef } from 'react';
import { Pause, Play, RotateCw, Crosshair } from 'lucide-react';

const PLAYER_SPEED = 5;
const WALK_ANIMATION_SPEED = 0.2;
const ENEMY_SPEED = 1;
const PROJECTILE_SPEED = 15;

// Simple Enemy Component
const Enemy = ({ x, facingRight }: { x: number; facingRight: boolean }) => (
  <div
    className="absolute bottom-24 z-10"
    style={{
      left: `${x}px`,
      transform: `translateX(-50%) scaleX(${facingRight ? 1 : -1})`,
      width: '60px',
      height: '110px',
      bottom: '96px'
    }}
  >
    {/* Torso */}
    <div className="absolute top-7 left-1/2 -translate-x-1/2 w-10 h-14 bg-destructive rounded-md" />
    {/* Cabeza */}
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-8 bg-destructive/80 rounded-full">
      <div className="absolute top-1/2 -translate-y-1/2 right-1 w-4 h-2 bg-black rounded-sm" />
    </div>
  </div>
);

// Projectile Component
const Projectile = ({ x, y }: { x: number; y: number }) => (
    <div 
        className="absolute w-2 h-1 bg-yellow-400 rounded-full"
        style={{ left: `${x}px`, top: `${y}px` }}
    />
);


export default function PlayPage() {
  const [position, setPosition] = useState({ x: 200 }); // Start player somewhere in the world
  const [isPaused, setIsPaused] = useState(false);
  
  // Animation state
  const [isMoving, setIsMoving] = useState(false);
  const [walkCycle, setWalkCycle] = useState(0);

  // Enemies state
  const initialEnemies = () => [
    { id: 1, x: 600, facingRight: false, direction: -1, patrolRange: { start: 500, end: 700 } },
    { id: 2, x: 800, facingRight: false, direction: 1, patrolRange: { start: 750, end: 950 } },
  ];
  const [enemies, setEnemies] = useState(initialEnemies);
  
  // Projectile state
  const [projectiles, setProjectiles] = useState<{id: number, x: number, y: number, direction: number}[]>([]);
  const nextProjectileId = useRef(0);

  const keys = useRef<{ [key: string]: boolean }>({});
  const gameLoopRef = useRef<number>();
  const playerState = useRef({ x: 200, facingRight: true });

  const resetGame = () => {
    playerState.current = { x: 200, facingRight: true };
    setPosition({ x: 200 });
    setIsPaused(false);
    setIsMoving(false);
    setWalkCycle(0);
    setEnemies(initialEnemies());
    setProjectiles([]);
  };

  const triggerAttack = () => {
    const playerX = playerState.current.x;
    // La pistola está a la altura del torso/brazos, aproximadamente a 60px de la parte superior del sprite de 110px de alto.
    // 96px (plataforma) + (110px (alto del jugador) - 52px (aproximado desde arriba))
    const playerY = window.innerHeight - (96 + 52); // Corrected Y position
    
    setProjectiles(prev => [
      ...prev,
      {
        id: nextProjectileId.current++,
        x: playerX + (playerState.current.facingRight ? 35 : -35),
        y: playerY,
        direction: playerState.current.facingRight ? 1 : -1,
      }
    ]);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsPaused(prev => !prev);
      }
      if (e.code === 'Space' || e.key === ' ') {
        e.preventDefault();
        triggerAttack();
      }
      keys.current[e.key.toLowerCase()] = true;
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      keys.current[e.key.toLowerCase()] = false;
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      if (gameLoopRef.current) {
        cancelAnimationFrame(gameLoopRef.current);
      }
    };
  }, []); // Empty dependency array is fine here

  useEffect(() => {
    const gameLoop = () => {
      if (!isPaused) {
        let moved = false;
        
        if (keys.current['a'] || keys.current['arrowleft']) {
          playerState.current.x -= PLAYER_SPEED;
          playerState.current.facingRight = false;
          moved = true;
        }
        if (keys.current['d'] || keys.current['arrowright']) {
          playerState.current.x += PLAYER_SPEED;
          playerState.current.facingRight = true;
          moved = true;
        }
        
        setPosition({ x: playerState.current.x });
        setIsMoving(moved);

        if(moved) {
          setWalkCycle(prev => prev + WALK_ANIMATION_SPEED);
        }

        // Enemy AI Logic
        setEnemies(currentEnemies => currentEnemies.map(enemy => {
          let newX = enemy.x + (enemy.direction * ENEMY_SPEED);
          let newDirection = enemy.direction;
          
          if (newX < enemy.patrolRange.start) {
            newX = enemy.patrolRange.start;
            newDirection = 1;
          } else if (newX > enemy.patrolRange.end) {
            newX = enemy.patrolRange.end;
            newDirection = -1;
          }
          
          return { ...enemy, x: newX, direction: newDirection, facingRight: newDirection === 1 };
        }));

        // Projectile Logic
        const newProjectiles: typeof projectiles = [];
        const hitEnemies = new Set<number>();

        for (const p of projectiles) {
          const newX = p.x + p.direction * PROJECTILE_SPEED;
          
          let hit = false;
          for (const enemy of enemies) {
              if (Math.abs(newX - enemy.x) < 30 && Math.abs(p.y - (window.innerHeight - 96 - 55)) < 55) {
                  hit = true;
                  hitEnemies.add(enemy.id);
                  break; 
              }
          }

          if (!hit && newX > 0 && newX < window.innerWidth + playerState.current.x) { // keep projectile if on screen
              newProjectiles.push({ ...p, x: newX });
          }
        }

        setProjectiles(newProjectiles);
        
        if (hitEnemies.size > 0) {
            setEnemies(currentEnemies => currentEnemies.filter(enemy => !hitEnemies.has(enemy.id)));
        }

      }
      gameLoopRef.current = requestAnimationFrame(gameLoop);
    };

    gameLoopRef.current = requestAnimationFrame(gameLoop);

    return () => {
      if (gameLoopRef.current) {
        cancelAnimationFrame(gameLoopRef.current);
      }
    };
  }, [isPaused, projectiles, enemies]); // Rerun on pause, projectiles, and enemies state change

  const bodyBob = isMoving ? Math.sin(walkCycle * 2) * 2 : 0;
  const leg1Bob = isMoving ? Math.sin(walkCycle) * 6 : 0;
  const leg2Bob = isMoving ? Math.sin(walkCycle + Math.PI) * 6 : 0;


  return (
    <div
      className="relative flex flex-col items-center justify-center min-h-screen text-white overflow-hidden"
      style={{
        backgroundImage: "url('/background.jpg')",
        backgroundSize: 'cover',
        backgroundPosition: `calc(50% - ${position.x * 0.1}px) center`,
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

      {/* Game World Container - The world moves, not the camera */}
      <div className="absolute inset-0" style={{ transform: `translateX(calc(50vw - ${position.x}px))` }}>
        {/* Plataforma del juego */}
        <div
            className="absolute bottom-0 left-0 w-full h-24"
            style={{
            backgroundImage: "url('/platform.jpg')",
            backgroundRepeat: 'repeat-x',
            backgroundSize: 'auto 100%',
            width: '100000px',
            left: '-50000px'
            }}
        />

        {/* Render Enemies */}
        {enemies.map(enemy => (
            <Enemy key={enemy.id} x={enemy.x} facingRight={enemy.facingRight} />
        ))}
        
        {/* Render Projectiles */}
        {projectiles.map(p => {
          // Adjust projectile position based on world scroll
          const screenY = p.y;
          return <Projectile key={p.id} x={p.x} y={screenY} />;
        })}
        
      </div>

       {/* Personaje Modular - RENDERED OUTSIDE THE MOVING WORLD */}
       <div
            className="absolute z-10 transition-transform duration-100"
            style={{ 
                left: `50%`,
                transform: `translateX(-50%) scaleX(${playerState.current.facingRight ? 1 : -1})`,
                width: '60px',
                height: '110px',
                bottom: `${96 + bodyBob}px`
            }}
        >
            {/* Piernas */}
            <div className="absolute bottom-0 left-1/2 -translate-x-[60%] w-3 h-12 bg-primary/80 rounded-full" style={{ bottom: `${leg1Bob}px` }} />
            <div className="absolute bottom-0 left-1/2 -translate-x-[40%] w-3 h-12 bg-primary/80 rounded-full" style={{ bottom: `${leg2Bob}px` }} />
            {/* Torso */}
            <div className="absolute top-7 left-1/2 -translate-x-1/2 w-10 h-14 bg-primary rounded-md" />
            {/* Brazos */}
            <div className="absolute top-8 left-1/2 -translate-x-[120%] w-3 h-12 bg-primary/80 rounded-full" />
            <div className="absolute top-8 left-1/2 translate-x-[20%] w-3 h-12 bg-primary/80 rounded-full">
                 {/* Pistola */}
                 <div
                    className="absolute top-1/2 -translate-y-1/2 left-0 w-8 h-4 bg-gray-600 rounded-sm"
                >
                    <div className="absolute top-0 left-0 w-4 h-1 bg-gray-400" />
                </div>
            </div>
            {/* Cabeza */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-8 bg-primary rounded-full">
                {/* Ojo/Visor */}
                <div className="absolute top-1/2 -translate-y-1/2 right-1 w-4 h-2 bg-black rounded-sm" />
            </div>
        </div>


      {/* Controles Virtuales */}
      <div className="absolute bottom-10 left-4 z-20 flex h-24 w-48">
        <div 
          className="w-1/2 h-full bg-black/30 rounded-l-full flex items-center justify-center active:bg-white/30"
          onTouchStart={() => keys.current['a'] = true}
          onTouchEnd={() => keys.current['a'] = false}
        >
          <div className="w-12 h-12 bg-white/40 rounded-full opacity-50"></div>
        </div>
         <div 
          className="w-1/2 h-full bg-black/30 rounded-r-full flex items-center justify-center active:bg-white/30"
          onTouchStart={() => keys.current['d'] = true}
          onTouchEnd={() => keys.current['d'] = false}
        >
          <div className="w-12 h-12 bg-white/40 rounded-full opacity-50"></div>
        </div>
      </div>
      <div className="absolute bottom-10 right-10 z-20">
        <div 
            className="w-24 h-24 bg-black/30 rounded-full flex items-center justify-center active:bg-white/30"
            onTouchStart={triggerAttack}
        >
          <div className="w-12 h-12 bg-white/40 rounded-full flex items-center justify-center">
            <Crosshair className="h-8 w-8 text-white/80"/>
          </div>
        </div>
      </div>
    </div>
  );
}
