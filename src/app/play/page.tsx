'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useState, useEffect, useRef } from 'react';
import { Pause, Play, RotateCw, Crosshair, ArrowUp } from 'lucide-react';

const PLAYER_SPEED = 1.2;
const FRICTION = 0.85;
const WALK_ANIMATION_SPEED = 0.2;
const ENEMY_SPEED = 1;
const PROJECTILE_SPEED = 15;
const JUMP_FORCE = -15;
const GRAVITY = 0.7;
const RECOIL_FORCE = 5;
const KNOCKBACK_FORCE = 15;
const KNOCKBACK_LIFT = -5;


// Simple Enemy Component
const Enemy = ({ x, y, facingRight }: { x: number; y: number; facingRight: boolean }) => (
  <div
    className="absolute z-10"
    style={{
      left: `${x}px`,
      bottom: `${y}px`,
      transform: `translateX(-50%) scaleX(${facingRight ? 1 : -1})`,
      width: '60px',
      height: '110px',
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
        style={{ left: `${x}px`, bottom: `${y}px` }}
    />
);


export default function PlayPage() {
  const [isPaused, setIsPaused] = useState(false);
  
  // Animation state
  const [isMoving, setIsMoving] = useState(false);
  const [walkCycle, setWalkCycle] = useState(0);

  // Enemies state
  const initialEnemies = () => [
    { id: 1, x: 600, y: 0, vx: 0, vy: 0, facingRight: false, direction: -1, patrolRange: { start: 500, end: 700 }, isGrounded: true },
    { id: 2, x: 800, y: 0, vx: 0, vy: 0, facingRight: false, direction: 1, patrolRange: { start: 750, end: 950 }, isGrounded: true },
  ];
  const [enemies, setEnemies] = useState(initialEnemies());
  
  // Projectile state
  const [projectiles, setProjectiles] = useState<{id: number, x: number, y: number, direction: number}[]>([]);
  const nextProjectileId = useRef(0);

  const keys = useRef<{ [key: string]: boolean }>({});
  const gameLoopRef = useRef<number>();
  const gameAreaRef = useRef<HTMLDivElement>(null);


  const playerState = useRef({
    x: 200,
    y: 0,
    vx: 0,
    vy: 0,
    facingRight: true,
    isGrounded: true,
  });

  const resetGame = () => {
    playerState.current = { x: 200, y: 0, vx: 0, vy: 0, facingRight: true, isGrounded: true };
    setIsPaused(false);
    setIsMoving(false);
    setWalkCycle(0);
    setEnemies(initialEnemies());
    setProjectiles([]);
  };

  const triggerAttack = () => {
    const playerX = playerState.current.x;
    const gunY = playerState.current.y + 58; // Position from the ground
    
    setProjectiles(prev => [
      ...prev,
      {
        id: nextProjectileId.current++,
        x: playerX + (playerState.current.facingRight ? 35 : -35),
        y: gunY,
        direction: playerState.current.facingRight ? 1 : -1,
      }
    ]);

    // Apply recoil
    playerState.current.vx += playerState.current.facingRight ? -RECOIL_FORCE : RECOIL_FORCE;
  };

  const triggerJump = () => {
    if (playerState.current.isGrounded) {
      playerState.current.vy = JUMP_FORCE;
      playerState.current.isGrounded = false;
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsPaused(prev => !prev);
        return;
      }
      if (isPaused) return;

      if (e.code === 'Space' || e.key === ' ') {
        e.preventDefault();
        triggerAttack();
      }
      if (e.key === 'w' || e.key === 'ArrowUp') {
        e.preventDefault();
        triggerJump();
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
  }, [isPaused]); 

  useEffect(() => {
    const gameLoop = () => {
      if (!isPaused) {
        let moved = false;
        
        // Player Horizontal Movement
        if (keys.current['a'] || keys.current['arrowleft']) {
            playerState.current.vx -= PLAYER_SPEED;
            playerState.current.facingRight = false;
            moved = true;
        }
        if (keys.current['d'] || keys.current['arrowright']) {
            playerState.current.vx += PLAYER_SPEED;
            playerState.current.facingRight = true;
            moved = true;
        }

        // Player Physics
        playerState.current.vx *= FRICTION;
        if (Math.abs(playerState.current.vx) < 0.1) playerState.current.vx = 0;
        playerState.current.vy += GRAVITY;

        playerState.current.x += playerState.current.vx;
        playerState.current.y += playerState.current.vy;
        playerState.current.isGrounded = false;


        // Platform collision
        const GROUND_LEVEL = 96;
        if (playerState.current.y > GROUND_LEVEL) {
            playerState.current.y = GROUND_LEVEL;
            playerState.current.vy = 0;
            playerState.current.isGrounded = true;
        }
        
        // This will trigger a re-render to update player position on screen
        // We use a function to ensure we don't depend on stale state values
        setEnemies(currentEnemies => [...currentEnemies]);


        setIsMoving(moved);
        if(moved && playerState.current.isGrounded) {
          setWalkCycle(prev => prev + WALK_ANIMATION_SPEED);
        }

        // Enemy AI & Physics
        setEnemies(currentEnemies => currentEnemies.map(enemy => {
          // AI Patrol logic
          if (enemy.isGrounded) {
             let newX = enemy.x + (enemy.direction * ENEMY_SPEED);
              let newDirection = enemy.direction;
              
              if (newX < enemy.patrolRange.start) {
                newX = enemy.patrolRange.start;
                newDirection = 1;
              } else if (newX > enemy.patrolRange.end) {
                newX = enemy.patrolRange.end;
                newDirection = -1;
              }
              enemy.x = newX;
              enemy.direction = newDirection;
              enemy.facingRight = newDirection === 1;
          }


          // Enemy Physics
          enemy.vx *= FRICTION;
          if (Math.abs(enemy.vx) < 0.1) enemy.vx = 0;
          enemy.vy += GRAVITY;

          enemy.x += enemy.vx;
          enemy.y += enemy.vy;
          enemy.isGrounded = false;

          if (enemy.y > GROUND_LEVEL) {
             enemy.y = GROUND_LEVEL;
             enemy.vy = 0;
             enemy.isGrounded = true;
          }

          return { ...enemy };
        }).filter(enemy => enemy.y < (worldYPosition ?? window.innerHeight) + 200)); // Remove enemies that fall off screen

        // Projectile Logic
        setProjectiles(currentProjectiles => {
          const newProjectiles: typeof projectiles = [];
          
          for (const p of currentProjectiles) {
            const newX = p.x + p.direction * PROJECTILE_SPEED;
            
            let hit = false;
            setEnemies(currentEnemies => currentEnemies.map(enemy => {
                const enemyHeight = 110;
                // Check X and Y collision
                if (Math.abs(newX - enemy.x) < 30 && p.y > enemy.y && p.y < enemy.y + enemyHeight) {
                    hit = true;
                    // Apply knockback
                    return { ...enemy, vx: enemy.vx + (p.direction * KNOCKBACK_FORCE), vy: enemy.vy + KNOCKBACK_LIFT };
                }
                return enemy;
            }));

            if (!hit && newX > -5000 && newX < (gameAreaRef.current?.scrollWidth ?? 5000)) { 
                newProjectiles.push({ ...p, x: newX });
            }
          }

          return newProjectiles;
        });
      }
      gameLoopRef.current = requestAnimationFrame(gameLoop);
    };

    gameLoopRef.current = requestAnimationFrame(gameLoop);

    return () => {
      if (gameLoopRef.current) {
        cancelAnimationFrame(gameLoopRef.current);
      }
    };
  }, [isPaused]); 

  const bodyBob = isMoving && playerState.current.isGrounded ? Math.sin(walkCycle * 2) * 2 : 0;
  const leg1Bob = isMoving && playerState.current.isGrounded ? Math.sin(walkCycle) * 6 : 0;
  const leg2Bob = isMoving && playerState.current.isGrounded ? Math.sin(walkCycle + Math.PI) * 6 : 0;

  // We need a separate state to trigger re-renders, since playerState.current doesn't.
  // This state is updated inside the game loop.
  const [_, setTick] = useState(0);
  useEffect(() => {
    const renderLoop = () => {
      setTick(t => t + 1);
      requestAnimationFrame(renderLoop);
    }
    const renderHandle = requestAnimationFrame(renderLoop);
    return () => cancelAnimationFrame(renderHandle);
  }, []);
  
  const [worldYPosition, setWorldYPosition] = useState<number | null>(null);

  useEffect(() => {
    setWorldYPosition(window.innerHeight - 96);
  }, []);

  return (
    <div
      ref={gameAreaRef}
      className="relative flex flex-col items-center justify-center min-h-screen text-white overflow-hidden"
      style={{
        backgroundImage: "url('/background.jpg')",
        backgroundSize: 'cover',
        backgroundPosition: `calc(50% - ${playerState.current.x * 0.1}px) center`,
        backgroundRepeat: 'repeat-x',
      }}
    >
      <div className="absolute top-4 right-4 z-30">
        <Button variant="outline" size="icon" onClick={() => setIsPaused(prev => !prev)}>
         {isPaused ? <Play className="h-6 w-6" /> : <Pause className="h-6 w-6" />}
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

      {/* Game World Container */}
      <div className="absolute inset-0" style={{ transform: `translateX(calc(50vw - ${playerState.current.x}px))` }}>
        {/* Plataforma del juego */}
        <div
            className="absolute h-24"
            style={{
              backgroundImage: "url('/platform.jpg')",
              backgroundRepeat: 'repeat-x',
              backgroundSize: 'auto 100%',
              width: '100000px',
              left: '-50000px',
              bottom: '0px'
            }}
        />

        {/* Render Enemies */}
        {enemies.map(enemy => (
            <Enemy key={enemy.id} x={enemy.x} y={96 - enemy.y} facingRight={enemy.facingRight} />
        ))}
        
        {/* Render Projectiles */}
        {worldYPosition !== null && projectiles.map(p => (
          <Projectile key={p.id} x={p.x} y={worldYPosition - p.y} />
        ))}
      </div>

       {/* Personaje Modular - RENDERED OUTSIDE THE MOVING WORLD */}
       <div
            className="absolute z-10 transition-transform duration-100"
            style={{ 
                left: `50%`,
                transform: `translateX(-50%) scaleX(${playerState.current.facingRight ? 1 : -1})`,
                width: '60px',
                height: '110px',
                bottom: `${96 - playerState.current.y + bodyBob}px`,
                transition: 'none', // Let JS handle position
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
      <div className="absolute bottom-10 right-10 z-20 flex gap-4">
        <div 
            className="w-24 h-24 bg-black/30 rounded-full flex items-center justify-center active:bg-white/30"
            onTouchStart={triggerJump}
        >
          <div className="w-12 h-12 bg-white/40 rounded-full flex items-center justify-center">
            <ArrowUp className="h-8 w-8 text-white/80"/>
          </div>
        </div>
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
