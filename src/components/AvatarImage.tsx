import { useState } from 'react';

interface AvatarImageProps {
  src: string;
  alt: string;
  className?: string;
}

export function AvatarImage({ src, alt, className = '' }: AvatarImageProps) {
  const [failed, setFailed] = useState(false);

  const initials = alt
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  if (failed || !src) {
    return (
      <div
        aria-label={alt}
        className={`${className} bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center font-label font-semibold text-sm`}
      >
        {initials}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`${className} object-cover`}
    />
  );
}
