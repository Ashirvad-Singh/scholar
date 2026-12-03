import React, { useState } from 'react';
import { GraduationCap } from 'lucide-react';
import { cn } from '../../lib/utils';

interface ImageWithFallbackProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function ImageWithFallback({
  src,
  alt,
  className,
  fallbackTitle,
}: ImageWithFallbackProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className={cn(
          'flex flex-col items-center justify-center bg-slate-100 text-slate-500 p-6 text-center',
          className
        )}
        role="img"
        aria-label={alt}
      >
        <GraduationCap className="h-8 w-8 text-slate-400 mb-2" />
        <span className="text-xs font-medium text-slate-600">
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
      onError={() => setHasError(true)}
      className={cn('object-cover', className)}
    />
  );
}
