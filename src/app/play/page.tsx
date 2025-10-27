'use client';

import { useGameLoop } from '@/hooks/useGameLoop';
import { Player } from '@/components/game/Player';
import { Enemy } from '@/components/game/Enemy';
import { Projectile } from '@/components/game/Projectile';
import { GameControls } from '@/components/game/GameControls';
import { PauseMenu } from '@/components/game/PauseMenu';
import { GameOverMenu } from '@/components/game/GameOverMenu';
import { Button } from '@/components/ui/button';
import { Pause, Play, Heart } from 'lucide-react';
import { useRef } from 'react';

export default function PlayPage() {
  const gameAreaRef = useRef<HTMLDivElement>(null);
  const {
    playerState,
    enemies,
    projectiles,
    isPaused,
    setIsPaused,
    resetGame,
    keys,
    triggerAttack,
    triggerJump,
    lives,
    isGameOver,
  } = useGameLoop(gameAreaRef);

  return (
    <div
      ref={gameAreaRef}
      className="relative flex flex-col items-center justify-center min-h-screen text-white overflow-hidden"
      style={{
        backgroundImage: "url('/background.jpg')",
        backgroundSize: 'cover',
        backgroundPosition: `calc(50% - ${playerState.x * 0.1}px) center`,
        backgroundRepeat: 'repeat-x',
      }}
    >
      <div className="absolute top-4 left-4 z-30 flex items-center gap-2">
        {Array(lives)
          .fill(0)
          .map((_, i) => (
            <Heart
              key={i}
              className="h-8 w-8 text-red-500"
              fill="currentColor"
            />
          ))}
      </div>

      <div className="absolute top-4 right-4 z-30">
        <Button
          variant="outline"
          size="icon"
          onClick={() => setIsPaused((prev) => !prev)}
          disabled={isGameOver}
        >
          {isPaused ? (
            <Play className="h-6 w-6" />
          ) : (
            <Pause className="h-6 w-6" />
          )}
        </Button>
      </div>

      {isPaused && !isGameOver && <PauseMenu onResume={() => setIsPaused(false)} onReset={resetGame} />}
      
      {isGameOver && <GameOverMenu onReset={resetGame} />}

      {/* Game World Container */}
      <div
        className="absolute inset-0"
        style={{ transform: `translateX(calc(50vw - ${playerState.x}px))` }}
      >
        {/* Plataforma del juego */}
        <div
          className="absolute h-24"
          style={{
            backgroundImage: "url('/platform.jpg')",
            backgroundRepeat: 'repeat-x',
            backgroundSize: 'auto 100%',
            width: '100000px',
            left: '-50000px',
            bottom: '0px',
          }}
        />

        {/* Render Enemies */}
        {enemies.map((enemy) => (
          <Enemy key={enemy.id} enemyState={enemy} />
        ))}

        {/* Render Projectiles */}
        {projectiles.map((p) => (
          <Projectile key={p.id} projectileState={p} />
        ))}
      </div>

      {/* Personaje Modular - RENDERED OUTSIDE THE MOVING WORLD */}
      {!isGameOver && <Player playerState={playerState} />}

      {/* Controles Virtuales */}
      <GameControls keys={keys} onJump={triggerJump} onAttack={triggerAttack} />
    </div>
  );
}
