'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import type { PlayerState, EnemyState, ProjectileState } from '@/lib/game/types';
import { 
    PLAYER_SPEED, 
    FRICTION, 
    WALK_ANIMATION_SPEED, 
    ENEMY_SPEED, 
    PROJECTILE_SPEED, 
    JUMP_FORCE, 
    GRAVITY, 
    RECOIL_FORCE, 
    KNOCKBACK_FORCE, 
    KNOCKBACK_LIFT,
    GROUND_LEVEL,
    DEATH_LEVEL,
    INITIAL_LIVES
} from '@/lib/game/constants';

const initialPlayerState: PlayerState = {
    x: 200,
    y: 0,
    vx: 0,
    vy: 0,
    facingRight: true,
    isGrounded: true,
    isMoving: false,
    walkCycle: 0,
};

const initialEnemies = (): EnemyState[] => [
    { id: 1, x: 600, y: 0, vx: 0, vy: 0, facingRight: false, direction: -1, patrolRange: { start: 500, end: 700 }, isGrounded: true },
    { id: 2, x: 800, y: 0, vx: 0, vy: 0, facingRight: false, direction: 1, patrolRange: { start: 750, end: 950 }, isGrounded: true },
];

export const useGameLoop = (gameAreaRef: React.RefObject<HTMLDivElement>) => {
    const [playerState, setPlayerState] = useState<PlayerState>(initialPlayerState);
    const [enemies, setEnemies] = useState<EnemyState[]>(initialEnemies());
    const [projectiles, setProjectiles] = useState<ProjectileState[]>([]);
    const [isPaused, setIsPaused] = useState(false);
    const [lives, setLives] = useState(INITIAL_LIVES);
    const [isGameOver, setIsGameOver] = useState(false);

    const keys = useRef<{ [key: string]: boolean }>({});
    const gameLoopRef = useRef<number>();
    const nextProjectileId = useRef(0);

    const resetGame = useCallback(() => {
        setPlayerState(initialPlayerState);
        setEnemies(initialEnemies());
        setProjectiles([]);
        setLives(INITIAL_LIVES);
        setIsGameOver(false);
        setIsPaused(false);
    }, []);

    const triggerAttack = useCallback(() => {
        if (isGameOver) return;
        setPlayerState(p => {
            const gunY = p.y + 58;
            
            setProjectiles(prev => [
                ...prev,
                {
                    id: nextProjectileId.current++,
                    x: p.x + (p.facingRight ? 35 : -35),
                    y: gunY,
                    direction: p.facingRight ? 1 : -1,
                }
            ]);

            return { ...p, vx: p.vx + (p.facingRight ? -RECOIL_FORCE : RECOIL_FORCE) };
        });
    }, [isGameOver]);

    const triggerJump = useCallback(() => {
        if (isGameOver) return;
        setPlayerState(p => {
            if (p.isGrounded) {
                return { ...p, vy: JUMP_FORCE, isGrounded: false };
            }
            return p;
        });
    }, [isGameOver]);

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                if (!isGameOver) {
                    setIsPaused(prev => !prev);
                }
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
    }, [isPaused, isGameOver, triggerAttack, triggerJump]);

    useEffect(() => {
        const gameLoop = () => {
            if (!isPaused) {
                // Player Logic
                setPlayerState(p => {
                    let newVx = p.vx;
                    let moved = false;
                    let newFacingRight = p.facingRight;
                    
                    if (keys.current['a'] || keys.current['arrowleft']) {
                        newVx -= PLAYER_SPEED;
                        newFacingRight = false;
                        moved = true;
                    }
                    if (keys.current['d'] || keys.current['arrowright']) {
                        newVx += PLAYER_SPEED;
                        newFacingRight = true;
                        moved = true;
                    }

                    newVx *= FRICTION;
                    if (Math.abs(newVx) < 0.1) newVx = 0;
                    let newVy = p.vy + GRAVITY;

                    let newX = p.x + newVx;
                    let newY = p.y + newVy;
                    let newIsGrounded = false;

                    if (newY < GROUND_LEVEL) {
                        newY = GROUND_LEVEL;
                        newVy = 0;
                        newIsGrounded = true;
                    }
                    
                    // Check for player death
                    if (newY < DEATH_LEVEL) {
                        const newLives = lives - 1;
                        setLives(newLives);

                        if (newLives <= 0) {
                            setIsGameOver(true);
                            setIsPaused(true);
                        } else {
                            // Reset player position
                            return {
                                ...initialPlayerState,
                                walkCycle: p.walkCycle, // Keep walk cycle to avoid visual jump
                            };
                        }
                    }

                    return {
                        ...p,
                        x: newX,
                        y: newY,
                        vx: newVx,
                        vy: newVy,
                        isGrounded: newIsGrounded,
                        facingRight: newFacingRight,
                        isMoving: moved,
                        walkCycle: (moved && newIsGrounded) ? p.walkCycle + WALK_ANIMATION_SPEED : p.walkCycle
                    };
                });
                
                // Enemy AI & Physics
                setEnemies(currentEnemies => currentEnemies.map(enemy => {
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

                    enemy.vx *= FRICTION;
                    if (Math.abs(enemy.vx) < 0.1) enemy.vx = 0;
                    enemy.vy += GRAVITY;

                    enemy.x += enemy.vx;
                    enemy.y += enemy.vy;
                    enemy.isGrounded = false;

                    if (enemy.y < GROUND_LEVEL) {
                        enemy.y = GROUND_LEVEL;
                        enemy.vy = 0;
                        enemy.isGrounded = true;
                    }

                    return { ...enemy };
                }).filter(enemy => enemy.y > DEATH_LEVEL));

                // Projectile Logic
                setProjectiles(currentProjectiles => {
                    const newProjectiles: typeof projectiles = [];
                    for (const p of currentProjectiles) {
                        const newX = p.x + p.direction * PROJECTILE_SPEED;
                        let hit = false;

                        setEnemies(currentEnemies => currentEnemies.map(enemy => {
                            const enemyHeight = 110;
                            if (Math.abs(newX - enemy.x) < 30 && p.y > enemy.y && p.y < enemy.y + enemyHeight) {
                                hit = true;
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
    }, [isPaused, gameAreaRef, lives]);

    return {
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
    };
};
