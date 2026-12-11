import { useState } from 'react';
import { Building2 } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = 'h-full w-full object-cover',
  loading = 'lazy',
  fallbackTitle,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0B1B34] via-[#13294B] to-[#1D3A66] p-6 text-center text-white"
      >
        <Building2 className="mb-3 h-8 w-8 text-[#DFB457]" aria-hidden="true" />
        <p className="font-display text-sm font-semibold tracking-tight text-white">
          {fallbackTitle || 'Property Vendor Nigeria'}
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
