'use client';

import type { PlayerState } from '@/lib/game/types';

interface PlayerProps {
    playerState: PlayerState;
}

export const Player = ({ playerState }: PlayerProps) => {
    const { x, y, facingRight, isGrounded, isMoving, walkCycle } = playerState;

    const bodyBob = isMoving && isGrounded ? Math.sin(walkCycle * 2) * 2 : 0;
    const leg1Bob = isMoving && isGrounded ? Math.sin(walkCycle) * 6 : 0;
    const leg2Bob = isMoving && isGrounded ? Math.sin(walkCycle + Math.PI) * 6 : 0;

    return (
        <div
            className="absolute z-10"
            style={{
                left: `50%`,
                transform: `translateX(-50%) scaleX(${facingRight ? 1 : -1})`,
                width: '60px',
                height: '110px',
                bottom: `${96 + y + bodyBob}px`,
                transition: 'none',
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
    );
};
