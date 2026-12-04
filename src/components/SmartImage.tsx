import { useState } from 'react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function SmartImage({
  src,
  alt,
  className = '',
  fallbackTitle,
}: SmartImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-gradient-to-br from-surface-container-lowest via-surface-container to-surface-container-high text-on-surface-variant p-6 text-center overflow-hidden ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg
          aria-hidden="true"
          className="absolute inset-0 w-full h-full opacity-20 pointer-events-none"
          viewBox="0 0 200 120"
          preserveAspectRatio="none"
        >
          <circle cx="30" cy="25" r="1.2" fill="#ffd165" />
          <circle cx="85" cy="18" r="1" fill="#dde2f6" />
          <circle cx="150" cy="30" r="1.5" fill="#ffd165" />
          <circle cx="170" cy="78" r="1" fill="#dde2f6" />
          <circle cx="62" cy="90" r="1.2" fill="#ffcf96" />
          <circle cx="120" cy="60" r="24" stroke="#ffd165" strokeWidth="0.6" strokeDasharray="3 3" fill="none" />
        </svg>
        <span className="material-symbols-outlined text-primary text-3xl mb-2 relative z-10">
          nights_stay
        </span>
        <span className="font-label-sm text-label-sm text-on-surface-variant uppercase relative z-10 max-w-[22ch]">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
