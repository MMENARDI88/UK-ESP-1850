import { useState } from 'react';
import { BookOpen } from 'lucide-react';

interface ArchivalPlateProps {
  src: string;
  alt: string;
  caption: string;
  aspectClass?: string;
  priority?: boolean;
}

export function ArchivalPlate({
  src,
  alt,
  caption,
  aspectClass = 'aspect-[4/3]',
  priority = false,
}: ArchivalPlateProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className="w-full">
      <div
        className={`relative w-full overflow-hidden border border-[#D6CEBE] bg-[#EBE6DF] ${aspectClass}`}
      >
        {!hasError ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            loading={priority ? 'eager' : 'lazy'}
            onError={() => setHasError(true)}
            className="h-full w-full object-cover object-center transition-transform duration-500 ease-out hover:scale-[1.015]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#F4EFE6] via-[#EBE6DF] to-[#E2DACB] p-6 text-center">
            <BookOpen className="mb-3 h-7 w-7 text-[#78350F]" strokeWidth={1.5} />
            <p className="font-editorial text-lg font-medium text-[#1C1917]">{alt}</p>
            <p className="mt-1 text-xs text-[#57534E]">Tavola d’archivio · 1850–1900</p>
          </div>
        )}
      </div>
      <figcaption className="mt-2.5 font-editorial text-sm italic leading-snug text-[#57534E]">
        {caption}
      </figcaption>
    </figure>
  );
}
