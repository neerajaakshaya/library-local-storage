import { useState } from 'react';

interface BookCoverImageProps {
  src: string;
  title: string;
  author: string;
  language: string;
  className?: string;
}

export function BookCoverImage({
  src,
  title,
  author,
  language,
  className = 'w-full h-full object-cover',
}: BookCoverImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div className="w-full h-full bg-gradient-to-br from-light-primary to-light-primary-container text-light-on-primary p-3 flex flex-col justify-between select-none">
        <span className="font-mono text-[10px] uppercase tracking-wider opacity-80">
          {language}
        </span>
        <div className="flex flex-col gap-1">
          <span className="font-title text-sm font-semibold leading-tight line-clamp-3">
            {title}
          </span>
          <span className="font-body text-[11px] opacity-80 line-clamp-1">{author}</span>
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={`${title} cover`}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
