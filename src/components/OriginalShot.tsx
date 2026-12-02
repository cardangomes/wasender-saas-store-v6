
import React from 'react';

export function OriginalShot({
  src,
  alt,
  width,
  height,
  caption,
  framed = false,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
  framed?: boolean;
}) {
  return (
    <figure className="overflow-hidden rounded-2xl bg-white shadow-soft ring-1 ring-navy-900/10">
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        decoding="async"
        className={`block h-auto w-full ${framed ? 'object-contain' : 'object-contain'}`}
      />
      <figcaption className="bg-navy-50/60 px-3.5 py-2 text-center text-[11px] font-semibold text-navy-600">
        {caption}
      </figcaption>
    </figure>
  );
}
