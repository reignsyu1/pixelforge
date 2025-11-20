import React from 'react';

interface PixelButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger';
  isLoading?: boolean;
}

export const PixelButton: React.FC<PixelButtonProps> = ({ 
  children, 
  className = '', 
  variant = 'primary', 
  isLoading,
  disabled,
  ...props 
}) => {
  
  const getVariantClasses = () => {
    switch (variant) {
      case 'primary':
        return 'bg-retro-blue border-retro-green text-white hover:bg-retro-green hover:text-retro-dark';
      case 'secondary':
        return 'bg-retro-slate border-retro-gray text-retro-gray hover:bg-retro-gray hover:text-retro-dark';
      case 'danger':
        return 'bg-retro-red border-retro-orange text-white hover:bg-retro-orange hover:text-retro-dark';
      default:
        return 'bg-retro-slate border-white';
    }
  };

  return (
    <button
      className={`
        relative px-6 py-2 text-xl uppercase tracking-wider font-bold transition-transform
        border-2 ${getVariantClasses()}
        shadow-pixel active:shadow-pixel-active active:translate-y-1 active:translate-x-1
        disabled:opacity-50 disabled:cursor-not-allowed disabled:active:transform-none disabled:shadow-pixel
        ${className}
      `}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <span className="flex items-center gap-2">
          <span className="animate-pulse">GENERATING...</span>
        </span>
      ) : (
        children
      )}
    </button>
  );
};