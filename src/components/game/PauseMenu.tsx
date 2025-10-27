'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Play, RotateCw } from 'lucide-react';

interface PauseMenuProps {
    onResume: () => void;
    onReset: () => void;
}

export const PauseMenu = ({ onResume, onReset }: PauseMenuProps) => {
    return (
        <div className="absolute inset-0 bg-black/70 flex flex-col items-center justify-center z-50">
            <div className="bg-card p-8 rounded-lg text-card-foreground text-center">
                <h2 className="text-4xl font-headline mb-6">Pausa</h2>
                <div className="flex flex-col gap-4">
                    <Button onClick={onResume} size="lg">
                        <Play className="mr-2" />
                        Reanudar
                    </Button>
                    <Button onClick={onReset} variant="secondary" size="lg">
                        <RotateCw className="mr-2" />
                        Reiniciar
                    </Button>
                    <Link href="/">
                        <Button variant="outline" size="lg" className="w-full">Volver al Inicio</Button>
                    </Link>
                </div>
            </div>
        </div>
    );
};
