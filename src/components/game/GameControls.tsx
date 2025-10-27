'use client';

import { ArrowUp, Crosshair } from 'lucide-react';
import React from 'react';

interface GameControlsProps {
    keys: React.MutableRefObject<{ [key: string]: boolean }>;
    onJump: () => void;
    onAttack: () => void;
}

export const GameControls = ({ keys, onJump, onAttack }: GameControlsProps) => {
    
    const handleTouchStart = (key: string) => () => {
        keys.current[key] = true;
    };
    
    const handleTouchEnd = (key: string) => () => {
        keys.current[key] = false;
    };
    
    return (
        <>
            {/* Controles de Movimiento */}
            <div className="absolute bottom-10 left-4 z-20 flex h-24 w-48 bg-black/30 rounded-full">
                <div
                    className="w-1/2 h-full flex items-center justify-center active:bg-white/30 rounded-l-full"
                    onTouchStart={handleTouchStart('a')}
                    onTouchEnd={handleTouchEnd('a')}
                >
                    <div className="w-12 h-12 bg-white/40 rounded-full opacity-50"></div>
                </div>
                <div
                    className="w-1/2 h-full flex items-center justify-center active:bg-white/30 rounded-r-full"
                    onTouchStart={handleTouchStart('d')}
                    onTouchEnd={handleTouchEnd('d')}
                >
                    <div className="w-12 h-12 bg-white/40 rounded-full opacity-50"></div>
                </div>
            </div>

            {/* Controles de Acción */}
            <div className="absolute bottom-10 right-10 z-20 flex gap-4">
                <div
                    className="w-24 h-24 bg-black/30 rounded-full flex items-center justify-center active:bg-white/30"
                    onTouchStart={onJump}
                >
                    <div className="w-12 h-12 bg-white/40 rounded-full flex items-center justify-center">
                        <ArrowUp className="h-8 w-8 text-white/80" />
                    </div>
                </div>
                <div
                    className="w-24 h-24 bg-black/30 rounded-full flex items-center justify-center active:bg-white/30"
                    onTouchStart={onAttack}
                >
                    <div className="w-12 h-12 bg-white/40 rounded-full flex items-center justify-center">
                        <Crosshair className="h-8 w-8 text-white/80" />
                    </div>
                </div>
            </div>
        </>
    );
};
