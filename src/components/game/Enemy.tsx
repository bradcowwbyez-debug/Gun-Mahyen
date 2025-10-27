'use client';

import type { EnemyState } from '@/lib/game/types';

interface EnemyProps {
    enemyState: EnemyState;
}

export const Enemy = ({ enemyState }: EnemyProps) => {
    const { x, y, facingRight } = enemyState;
    return (
        <div
            className="absolute z-10"
            style={{
                left: `${x}px`,
                bottom: `${96 + y}px`,
                transform: `translateX(-50%) scaleX(${facingRight ? 1 : -1})`,
                width: '60px',
                height: '110px',
                transition: 'none',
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
};
