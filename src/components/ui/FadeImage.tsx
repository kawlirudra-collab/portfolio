import { useState, type ImgHTMLAttributes } from 'react';

interface FadeImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  fallbackSrc?: string;
}

export function FadeImage({
  src,
  fallbackSrc,
  className = '',
  onLoad,
  onError,
  alt = '',
  ...rest
}: FadeImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [currentSrc, setCurrentSrc] = useState(src);
  const [usedFallback, setUsedFallback] = useState(false);

  if (src !== currentSrc && !usedFallback) {
    setCurrentSrc(src);
    setLoaded(false);
  }

  return (
    <img
      {...rest}
      src={currentSrc}
      alt={alt}
      onLoad={(e) => {
        setLoaded(true);
        onLoad?.(e);
      }}
      onError={(e) => {
        if (fallbackSrc && !usedFallback) {
          setUsedFallback(true);
          setCurrentSrc(fallbackSrc);
        } else {
          setLoaded(true);
        }
        onError?.(e);
      }}
      className={`transition-opacity duration-300 ${loaded ? 'opacity-100' : 'opacity-0'} ${className}`}
    />
  );
}
