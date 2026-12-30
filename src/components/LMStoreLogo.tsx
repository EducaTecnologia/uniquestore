import React from 'react';

interface LMStoreLogoProps {
  variant?: 'full' | 'compact' | 'icon';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  theme?: 'dark' | 'light';
  inverted?: boolean;
}

export const LMStoreLogo: React.FC<LMStoreLogoProps> = ({
  variant = 'full',
  size = 'md',
  className = '',
  theme = 'dark',
  inverted = false,
}) => {
  const isLightSurface = theme === 'light' || inverted;

  const heightClass =
    variant === 'icon'
      ? size === 'sm'
        ? 'h-8'
        : size === 'lg'
        ? 'h-12'
        : 'h-10'
      : size === 'sm'
      ? 'h-8 sm:h-9'
      : size === 'lg'
      ? 'h-12 sm:h-14'
      : 'h-10 sm:h-11';

  const frameClass = isLightSurface
    ? 'bg-black border border-white/15 rounded-lg px-2 py-1'
    : 'bg-black border border-slate-900/15 rounded-lg px-2 py-1 shadow-xs';

  return (
    <div
      className={`inline-flex items-center select-none shrink-0 overflow-hidden ${frameClass} ${heightClass} ${className}`}
      title="Unique Music - Instrumentos Musicais & Áudio Profissional"
    >
      <img
        src="/assets/aistudio/1796267986298_c8c13e4b.jpg"
        alt="Unique Music"
        referrerPolicy="no-referrer"
        className="h-full w-auto object-contain block"
      />
    </div>
  );
};
