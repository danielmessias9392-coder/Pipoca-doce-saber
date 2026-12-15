interface BrandLogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
}

export function BrandLogo({ variant = 'dark', compact = false }: BrandLogoProps) {
  const titleColor = variant === 'light' ? 'text-cocoa-50' : 'text-cocoa-900';
  const ampColor = variant === 'light' ? 'text-gold-400' : 'text-gold-600';

  return (
    <span className="inline-flex items-center gap-2.5 shrink-0 whitespace-nowrap">
      <svg
        width={compact ? 30 : 36}
        height={compact ? 30 : 36}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Artisanal Cart Emblem */}
        <rect
          x="2"
          y="2"
          width="36"
          height="36"
          rx="10"
          fill={variant === 'light' ? '#3D2217' : '#2C1810'}
          stroke="#D1A348"
          strokeWidth="1.5"
        />
        {/* Awning stripe */}
        <path
          d="M8 14C8 11.7909 9.79086 10 12 10H28C30.2091 10 32 11.7909 32 14V16.5C32 17.6046 31.1046 18.5 30 18.5C28.8954 18.5 28 17.6046 28 16.5C28 17.6046 27.1046 18.5 26 18.5C24.8954 18.5 24 17.6046 24 16.5C24 17.6046 23.1046 18.5 22 18.5C20.8954 18.5 20 17.6046 20 16.5C20 17.6046 19.1046 18.5 18 18.5C16.8954 18.5 16 17.6046 16 16.5C16 17.6046 15.1046 18.5 14 18.5C12.8954 18.5 12 17.6046 12 16.5C12 17.6046 11.1046 18.5 10 18.5C8.89543 18.5 8 17.6046 8 16.5V14Z"
          fill="#B91C1C"
        />
        {/* Golden popcorn / churro crown */}
        <circle cx="15" cy="24.5" r="2.2" fill="#E3BE72" />
        <circle cx="20" cy="23" r="2.6" fill="#D1A348" />
        <circle cx="25" cy="24.5" r="2.2" fill="#E3BE72" />
        {/* Base cup */}
        <path
          d="M12.5 27.5H27.5L25.5 32.5C25.25 33.1 24.65 33.5 24 33.5H16C15.35 33.5 14.75 33.1 14.5 32.5L12.5 27.5Z"
          fill="#D1A348"
        />
      </svg>
      <span
        className={`font-display font-semibold tracking-tight ${
          compact ? 'text-base sm:text-lg' : 'text-lg sm:text-xl'
        } ${titleColor}`}
      >
        Pipocas<span className={ampColor}>&amp;</span>churros Doce Sabor
      </span>
    </span>
  );
}
