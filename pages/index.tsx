import { useState, useCallback, useEffect } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";

const SLIDES = [
  { src: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&h=600&fit=crop", alt: "Modern house exterior" },
  { src: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&h=600&fit=crop", alt: "Living room interior" },
  { src: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop", alt: "Modern kitchen" },
  { src: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop", alt: "House front view" },
  { src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop", alt: "Luxury home exterior" },
  { src: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop", alt: "Modern bathroom" },
  { src: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&h=600&fit=crop", alt: "Bedroom interior" },
  { src: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&h=600&fit=crop", alt: "Dining room" },
  { src: "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=800&h=600&fit=crop", alt: "Backyard with pool" },
  { src: "https://images.unsplash.com/photo-1560185127-6ed189bf02f4?w=800&h=600&fit=crop", alt: "Building architecture" },
  { src: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&h=600&fit=crop", alt: "Suburban home" },
  { src: "https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?w=800&h=600&fit=crop", alt: "House with red door" },
];

function Carousel({
  onSlideClick,
  className = "",
}: {
  onSlideClick?: (index: number) => void;
  className?: string;
}) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);
  const [emblaMainRef, emblaMainApi] = useEmblaCarousel();
  const [emblaThumbsRef, emblaThumbsApi] = useEmblaCarousel({
    containScroll: "keepSnaps",
    dragFree: true,
  });

  const scrollPrev = useCallback(() => emblaMainApi?.scrollPrev(), [emblaMainApi]);
  const scrollNext = useCallback(() => emblaMainApi?.scrollNext(), [emblaMainApi]);

  const onThumbClick = useCallback(
    (index: number) => {
      if (!emblaMainApi || !emblaThumbsApi) return;
      emblaMainApi.scrollTo(index);
    },
    [emblaMainApi, emblaThumbsApi]
  );

  const onSelect = useCallback(() => {
    if (!emblaMainApi || !emblaThumbsApi) return;
    setSelectedIndex(emblaMainApi.selectedScrollSnap());
    setCanScrollPrev(emblaMainApi.canScrollPrev());
    setCanScrollNext(emblaMainApi.canScrollNext());
    emblaThumbsApi.scrollTo(emblaMainApi.selectedScrollSnap());
  }, [emblaMainApi, emblaThumbsApi]);

  useEffect(() => {
    if (!emblaMainApi) return;
    emblaMainApi.on("select", onSelect).on("reInit", onSelect);
    return () => {
      emblaMainApi.off("select", onSelect).off("reInit", onSelect);
    };
  }, [emblaMainApi, onSelect]);

  return (
    <div className={`embla ${className}`}>
      <div className="embla__main">
        <div className="embla__viewport" ref={emblaMainRef}>
          <div className="embla__container">
            {SLIDES.map((slide, index) => (
              <div className="embla__slide" key={index}>
                <div
                  className="embla__slide-inner"
                  onClick={() => onSlideClick?.(index)}
                >
                  <Image
                    src={slide.src}
                    alt={slide.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 48rem"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
        <button
          className="embla__arrow embla__arrow--prev"
          onClick={scrollPrev}
          disabled={!canScrollPrev}
          type="button"
        >
          ‹
        </button>
        <button
          className="embla__arrow embla__arrow--next"
          onClick={scrollNext}
          disabled={!canScrollNext}
          type="button"
        >
          ›
        </button>
      </div>

      <div className="embla-thumbs">
        <div className="embla-thumbs__viewport" ref={emblaThumbsRef}>
          <div className="embla-thumbs__container">
            {SLIDES.map((slide, index) => (
              <div
                className={`embla-thumbs__slide ${
                  index === selectedIndex ? "embla-thumbs__slide--selected" : ""
                }`}
                key={index}
              >
                <button onClick={() => onThumbClick(index)} type="button">
                  <div className="embla-thumbs__slide-inner">
                    <Image
                      src={slide.src}
                      alt={slide.alt}
                      fill
                      sizes="25vw"
                    />
                  </div>
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const [dialogOpen, setDialogOpen] = useState(false);

  const openDialog = useCallback(() => {
    setDialogOpen(true);
  }, []);

  useEffect(() => {
    if (!dialogOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDialogOpen(false);
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [dialogOpen]);

  return (
    <div className="flex min-h-screen items-center justify-center p-8">
      <div className="w-full max-w-3xl">
        <h1 className="mb-4 text-2xl font-semibold">
          Embla Carousel Bug Repro
        </h1>

        <Carousel onSlideClick={openDialog} />
      </div>

      {dialogOpen && (
        <div
          className="dialog-overlay"
          onClick={(e) => {
            if (e.target === e.currentTarget) setDialogOpen(false);
          }}
        >
          <button
            className="dialog-close"
            onClick={() => setDialogOpen(false)}
            type="button"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
          <div className="dialog-content">
            <Carousel className="embla--fullscreen" />
          </div>
        </div>
      )}
    </div>
  );
}
