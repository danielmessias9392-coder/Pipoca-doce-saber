import { useState } from 'react';
import { UtensilsCrossed } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export function ResilientImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle,
  loading = 'lazy',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-cocoa-900 via-cocoa-800 to-cocoa-950 text-cocoa-100 p-6 text-center ${className}`}
      >
        <div className="w-12 h-12 rounded-full border border-gold-400/40 bg-cocoa-900/80 flex items-center justify-center text-gold-300">
          <UtensilsCrossed className="w-5 h-5" />
        </div>
        <p className="font-display text-sm font-medium text-gold-100 max-w-[22ch]">
          {fallbackTitle || alt}
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
