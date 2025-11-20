import React from 'react';

interface PixelCardProps {
  children: React.ReactNode;
  title?: string;
  className?: string;
}

export const PixelCard: React.FC<PixelCardProps> = ({ children, title, className = '' }) => {
  return (
    <div className={`bg-retro-slate border-4 border-retro-gray p-1 shadow-pixel ${className}`}>
      <div className="border-2 border-retro-dark h-full bg-retro-dark bg-opacity-50 backdrop-blur-sm p-4 relative">
        {/* Corner decorations */}
        <div className="absolute -top-1 -left-1 w-2 h-2 bg-retro-gray"></div>
        <div className="absolute -top-1 -right-1 w-2 h-2 bg-retro-gray"></div>
        <div className="absolute -bottom-1 -left-1 w-2 h-2 bg-retro-gray"></div>
        <div className="absolute -bottom-1 -right-1 w-2 h-2 bg-retro-gray"></div>
        
        {title && (
          <div className="absolute -top-5 left-1/2 transform -translate-x-1/2 bg-retro-slate border-2 border-retro-gray px-4 py-1 shadow-pixel-sm">
            <h3 className="text-retro-yellow text-xl tracking-widest uppercase">{title}</h3>
          </div>
        )}
        
        <div className="mt-2">
          {children}
        </div>
      </div>
    </div>
  );
};