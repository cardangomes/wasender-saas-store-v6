import { useEffect, useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useReveal } from '@/hooks/useReveal';

export interface GalleryImage {
  src: string;
  caption: string;
}

/**
 * Professional screenshot gallery for product offers.
 * Thumbnails scroll horizontally on mobile; click opens a lightbox with
 * keyboard navigation (Esc / arrows) and swipe support. Preserves the
 * original aspect ratio of the captures.
 */
export function ScreenshotGallery({
  images,
  productName,
}: {
  images: GalleryImage[];
  productName: string;
}) {
  const { ref, visible } = useReveal();
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [touchStart, setTouchStart] = useState<number | null>(null);

  const step = (dir: 1 | -1) => {
    setOpenIndex((cur) => (cur === null ? null : (cur + dir + images.length) % images.length));
  };

  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenIndex(null);
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [openIndex === null, images.length]);

  return (
    <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''}`}>
      <h4 className="text-xs font-bold uppercase tracking-wider text-navy-500">
        Telas originais do {productName}
      </h4>

      <div className="mt-3 flex gap-3 overflow-x-auto pb-2 [-webkit-overflow-scrolling:touch] sm:grid sm:grid-cols-2 sm:overflow-visible lg:grid-cols-3">
        {images.map((img, i) => (
          <button
            key={img.src}
            onClick={() => setOpenIndex(i)}
            className="group relative w-[260px] flex-shrink-0 overflow-hidden rounded-xl bg-navy-50 shadow-soft ring-1 ring-navy-900/10 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-card sm:w-auto"
            aria-label={`Ampliar tela: ${img.caption}`}
          >
            <img
              src={img.src}
              alt={`${productName}: ${img.caption}`}
              width={800}
              height={450}
              loading="lazy"
              decoding="async"
              className="aspect-video w-full object-cover object-left-top transition-transform duration-300 group-hover:scale-[1.03]"
            />
            <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-950/80 to-transparent px-3 py-2 text-left text-[11px] font-semibold text-white">
              {img.caption}
            </span>
          </button>
        ))}
      </div>
      <p className="mt-1.5 text-center text-[11px] text-navy-400 sm:hidden">
        Arraste para ver todas as telas →
      </p>

      {openIndex !== null && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-navy-950/90 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={`Tela ampliada do ${productName}`}
          onClick={() => setOpenIndex(null)}
          onTouchStart={(e) => setTouchStart(e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchStart === null) return;
            const dx = e.changedTouches[0].clientX - touchStart;
            if (Math.abs(dx) > 48) step(dx > 0 ? -1 : 1);
            setTouchStart(null);
          }}
        >
          <button
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white ring-1 ring-white/20 transition hover:bg-white/20"
            onClick={() => setOpenIndex(null)}
            aria-label="Fechar"
          >
            <X className="h-5 w-5" />
          </button>
          <button
            className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white ring-1 ring-white/20 transition hover:bg-white/20"
            onClick={(e) => { e.stopPropagation(); step(-1); }}
            aria-label="Tela anterior"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <figure className="max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <img
              src={images[openIndex].src}
              alt={`${productName}: ${images[openIndex].caption}`}
              width={1600}
              height={858}
              className="max-h-[80vh] w-auto max-w-full rounded-xl object-contain shadow-card"
            />
            <figcaption className="mt-3 text-center text-sm font-medium text-white">
              {productName} — {images[openIndex].caption}
              <span className="ml-2 text-navy-300">
                ({openIndex + 1} de {images.length})
              </span>
            </figcaption>
          </figure>
          <button
            className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white ring-1 ring-white/20 transition hover:bg-white/20"
            onClick={(e) => { e.stopPropagation(); step(1); }}
            aria-label="Próxima tela"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>
      )}
    </div>
  );
}
