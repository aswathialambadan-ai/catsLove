import React from 'react';
import type { PawPrint } from '../types';

interface PawCanvasProps {
  pawPrints: PawPrint[];
  onAddPaw: (x: number, y: number) => void;
}

export const PawCanvas: React.FC<PawCanvasProps> = ({ pawPrints, onAddPaw }) => {
  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    onAddPaw(x, y);
  };

  return (
    <div
      onClick={handleClick}
      className="absolute inset-0 z-10 cursor-crosshair overflow-hidden pointer-events-auto"
      style={{ touchAction: 'none' }}
    >
      {pawPrints.map((paw) => (
        <div
          key={paw.id}
          className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none animate-paw-pop text-pink-400/80"
          style={{
            left: `${paw.x}px`,
            top: `${paw.y}px`,
            transform: `translate(-50%, -50%) rotate(${paw.rotation}deg)`,
          }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <ellipse cx="12" cy="15" rx="5" ry="4" />
            <circle cx="6" cy="9" r="2" />
            <circle cx="10" cy="6" r="2" />
            <circle cx="14" cy="6" r="2" />
            <circle cx="18" cy="9" r="2" />
          </svg>
        </div>
      ))}
    </div>
  );
};
