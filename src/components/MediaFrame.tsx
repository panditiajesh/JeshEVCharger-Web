import React, { useState } from 'react';
import { Zap } from 'lucide-react';

interface MediaFrameProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  aspectClass?: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  children?: React.ReactNode;
}

export const MediaFrame: React.FC<MediaFrameProps> = ({
  src,
  alt,
  fallbackTitle,
  aspectClass = 'aspect-[4/3]',
  className = '',
  imgClassName = '',
  priority = false,
  children,
}) => {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-[#0D0E10] ${aspectClass} ${className}`}
    >
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          onError={() => setHasError(true)}
          className={`h-full w-full object-cover transition-transform duration-500 ease-out ${imgClassName}`}
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#141619] via-[#0D0E10] to-[#050505] p-6 text-center">
          <Zap className="mb-3 h-7 w-7 text-[#A5F500]" strokeWidth={1.5} />
          <p className="font-display text-base font-medium text-white">
            {fallbackTitle}
          </p>
          <p className="mt-1 text-xs text-[#9A9FA6]">
            JESH EV CHARGER · NH-40 Mydukur
          </p>
        </div>
      )}
      {children}
    </div>
  );
};
