'use client';

import type { ProjectileState } from '@/lib/game/types';

interface ProjectileProps {
    projectileState: ProjectileState;
}

export const Projectile = ({ projectileState }: ProjectileProps) => (
    <div
        className="absolute w-2 h-1 bg-yellow-400 rounded-full"
        style={{ 
            left: `${projectileState.x}px`, 
            bottom: `${projectileState.y}px`,
            transition: 'none',
        }}
    />
);
