import { useEffect, useRef, useState } from 'react';

interface OptimizedImageProps {
  src: string;
  alt: string;
  className?: string;
  wrapperClassName?: string;
  priority?: boolean;
  tone?: 'light' | 'dark' | 'transparent';
  draggable?: boolean;
  fallbackLabel?: string;
}

export default function OptimizedImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  wrapperClassName = 'w-full h-full',
  priority = false,
  tone = 'light',
  draggable,
  fallbackLabel,
}: OptimizedImageProps) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth > 0) {
      setLoaded(true);
    } else {
      setLoaded(false);
    }
  }, [src]);

  const shimmerClass =
    tone === 'dark'
      ? 'bg-charcoal-card'
      : tone === 'transparent'
        ? 'bg-surface-subtle/60'
        : 'bg-surface-subtle';

  const fallbackClass =
    tone === 'dark'
      ? 'bg-charcoal-card text-charcoal-muted'
      : 'bg-surface-subtle text-on-surface-muted';

  const initials = fallbackLabel
    ? fallbackLabel
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase() ?? '')
        .join('')
    : '';

  return (
    <div className={`relative overflow-hidden ${wrapperClassName}`}>
      {tone !== 'transparent' && !loaded && !failed && (
        <div
          aria-hidden="true"
          className={`absolute inset-0 animate-pulse ${shimmerClass}`}
        />
      )}

      {failed ? (
        <div
          role="img"
          aria-label={alt}
          className={`w-full h-full flex items-center justify-center ${fallbackClass}`}
        >
          {initials ? (
            <span className="text-xs font-bold tracking-tight">{initials}</span>
          ) : (
            <span className="material-symbols-outlined text-2xl opacity-50" aria-hidden="true">
              image
            </span>
          )}
        </div>
      ) : (
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          fetchPriority={priority ? 'high' : 'auto'}
          referrerPolicy="no-referrer"
          draggable={draggable}
          onLoad={() => setLoaded(true)}
          onError={() => {
            setFailed(true);
            setLoaded(true);
          }}
          className={`${className} transition-opacity duration-300 ease-out ${
            loaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}
    </div>
  );
}
