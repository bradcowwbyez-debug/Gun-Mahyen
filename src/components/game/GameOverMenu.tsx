'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { RotateCw } from 'lucide-react';

interface GameOverMenuProps {
  onReset: () => void;
}

export const GameOverMenu = ({ onReset }: GameOverMenuProps) => {
  return (
    <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center z-50">
      <div className="bg-card p-8 rounded-lg text-card-foreground text-center">
        <h2 className="text-5xl font-headline mb-6 text-destructive">
          Game Over
        </h2>
        <div className="flex flex-col gap-4">
          <Button onClick={onReset} size="lg">
            <RotateCw className="mr-2" />
            Volver a Intentar
          </Button>
          <Link href="/">
            <Button variant="outline" size="lg" className="w-full">
              Volver al Inicio
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};
