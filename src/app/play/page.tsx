'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useState, useEffect, useRef } from 'react';
import { Pause, Play, RotateCw, Sword } from 'lucide-react';

const PLAYER_SPEED = 5;
const ATTACK_DURATION = 15; // in frames
const ATTACK_REACH = 80; // how far the sword reaches
const ATTACK_WIDTH = 50; // how wide the sword swings
const ATTACK_SWING_ANGLE = 140;
const WALK_ANIMATION_SPEED = 0.2;
const ENEMY_SPEED = 1;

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


export default function PlayPage() {
  const [position, setPosition] = useState({ x: 200 }); // Start player somewhere in the world
  const [isPaused, setIsPaused] = useState(false);
  const [facingRight, setFacingRight] = useState(true);
  
  // Sword state
  const [isAttacking, setIsAttacking] = useState(false);
  const [attackCounter, setAttackCounter] = useState(0);
  const [swordRotation, setSwordRotation] = useState(0);

  // Animation state
  const [isMoving, setIsMoving] = useState(false);
  const [walkCycle, setWalkCycle] = useState(0);

  // Enemies state
  const initialEnemies = () => [
    { id: 1, x: 600, facingRight: false, direction: -1, patrolRange: { start: 500, end: 700 } },
    { id: 2, x: 800, facingRight: false, direction: 1, patrolRange: { start: 750, end: 950 } },
  ];
  const [enemies, setEnemies] = useState(initialEnemies);

  const keys = useRef<{ [key: string]: boolean }>({});
  const gameLoopRef = useRef<number>();
  const playerState = useRef({ x: 200, facingRight: true });

  const resetGame = () => {
    playerState.current = { x: 200, facingRight: true };
    setPosition({ x: 200 });
    setIsPaused(false);
    setFacingRight(true);
    setIsAttacking(false);
    setAttackCounter(0);
    setIsMoving(false);
    setWalkCycle(0);
    setEnemies(initialEnemies());
  };

  const triggerAttack = () => {
    if (!isAttacking) {
      setIsAttacking(true);
      setAttackCounter(0);
    }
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
  }, [isAttacking]); // Only re-bind on isAttacking change for triggerAttack closure

  useEffect(() => {
    const gameLoop = () => {
      if (!isPaused) {
        let moved = false;
        
        if (keys.current['a'] || keys.current['arrowleft']) {
          playerState.current.x -= PLAYER_SPEED;
          if (playerState.current.facingRight) {
              playerState.current.facingRight = false;
              setFacingRight(false);
          }
          moved = true;
        }
        if (keys.current['d'] || keys.current['arrowright']) {
          playerState.current.x += PLAYER_SPEED;
          if (!playerState.current.facingRight) {
              playerState.current.facingRight = true;
              setFacingRight(true);
          }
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

        // Attack Logic
        if (isAttacking) {
          const newCounter = attackCounter + 1;
          
          // Hit detection on a specific frame of the animation
          if (newCounter === Math.floor(ATTACK_DURATION / 2)) {
            const attackX = playerState.current.x + (playerState.current.facingRight ? ATTACK_REACH / 2 : -ATTACK_REACH / 2);
            setEnemies(currentEnemies => currentEnemies.filter(enemy => {
              const distance = Math.abs(enemy.x - attackX);
              return distance > ATTACK_WIDTH / 2;
            }));
          }

          if (newCounter >= ATTACK_DURATION) {
            setIsAttacking(false);
            setAttackCounter(0);
            setSwordRotation(0);
          } else {
            setAttackCounter(newCounter);
            const swingProgress = newCounter / ATTACK_DURATION;
            const angle = Math.sin(swingProgress * Math.PI) * ATTACK_SWING_ANGLE;
            setSwordRotation(angle);
          }
        } else {
          setSwordRotation(0);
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
  }, [isPaused, isAttacking, attackCounter]);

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
        
      </div>

       {/* Personaje Modular - RENDERED OUTSIDE THE MOVING WORLD */}
       <div
            className="absolute z-10 transition-transform duration-100"
            style={{ 
                left: `50%`,
                transform: `translateX(-50%) scaleX(${facingRight ? 1 : -1})`,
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
                {/* Espada */}
                <div
                    className="absolute top-0 left-1/2 bg-gray-400 rounded-sm"
                    style={{
                        width: '6px',
                        height: '50px',
                        transformOrigin: 'bottom center',
                        transform: `rotate(${swordRotation}deg)`,
                        transition: isAttacking ? 'transform 0.05s linear' : 'transform 0.1s ease-out',
                    }}
                >
                    <div className="absolute -bottom-1 left-[-4px] w-4 h-2 bg-gray-600 rounded-sm" />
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
            <Sword className="h-8 w-8 text-white/80"/>
          </div>
        </div>
      </div>
    </div>
  );
}
