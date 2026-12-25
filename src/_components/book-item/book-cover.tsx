import { useState } from 'react';
import { BookIcon } from '../ui/icons';

interface BookCoverProps {
  src: string;
  title: string;
  className: string;
}

export function BookCover({ src, title, className }: BookCoverProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const alt = `${title} 표지`;

  if (!src || failedSrc === src) {
    return (
      <div
        role="img"
        aria-label={`${alt} 없음`}
        className={`flex items-center justify-center bg-surface text-subtitle ${className}`}
      >
        <BookIcon className="w-1/2 opacity-60" />
      </div>
    );
  }

  return (
    <img
      loading="lazy"
      src={src}
      alt={alt}
      onError={() => setFailedSrc(src)}
      className={`bg-surface object-cover ${className}`}
    />
  );
}
