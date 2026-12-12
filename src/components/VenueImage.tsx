import { Gamepad2 } from 'lucide-react';
import { useState } from 'react';

interface VenueImageProps {
  src: string;
  alt: string;
  accentGradient: string;
  className?: string;
}

export function VenueImage({
  src,
  alt,
  accentGradient,
  className = 'h-full w-full object-cover',
}: VenueImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex items-center justify-center bg-gradient-to-br ${accentGradient} ${className}`}
        aria-label={alt}
      >
        <Gamepad2 className="h-10 w-10 text-[#00E5FF]/40" />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={className}
      draggable={false}
    />
  );
}
