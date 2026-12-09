import { useState, type ReactNode } from 'react';

interface ResidentialImageProps {
  src: string;
  alt: string;
  aspectClass?: string;
  priority?: boolean;
  className?: string;
  overlay?: ReactNode;
}

/**
 * Architectural white gallery-matted photography frame.
 * Zero visible captions beneath photographs; clean descriptive alt text for accessibility.
 */
export function ResidentialImage({
  src,
  alt,
  aspectClass = 'aspect-[4/3]',
  priority = false,
  className = '',
  overlay,
}: ResidentialImageProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`bg-white p-2 sm:p-2.5 rounded-[24px] shadow-[0_22px_56px_-22px_rgba(23,76,41,0.2)] border border-[#174C29]/8 ${className}`}
    >
      <div
        className={`relative w-full overflow-hidden rounded-[17px] bg-[#F1EDE2] ${aspectClass}`}
      >
        {!failed ? (
          <img
            src={src}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#F8F6F0]">
            <p className="text-sm font-medium text-[#174C29] max-w-xs">{alt}</p>
          </div>
        )}
        {overlay}
      </div>
    </div>
  );
}
