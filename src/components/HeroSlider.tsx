import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { Skeleton } from '@/components/ui/skeleton';
import type { HeroSlide } from '@/hooks/useHeroSlides';

export const AUTO_ADVANCE_MS = 5000;
export const HERO_HEIGHT_CLASS = 'h-[420px] sm:h-[500px] md:h-[600px]';

export function HeroLoader() {
  return (
    <div className="absolute inset-0 flex items-center justify-center" role="status" aria-label="Loading hero">
      <Loader2 className="h-10 w-10 animate-spin text-white/70" />
    </div>
  );
}

interface HeroSliderProps {
  slides: HeroSlide[];
}

/**
 * Rotating hero slider for the public homepage.
 * Auto-advances every 5s, pauses on hover, arrow and indicator controls.
 * Shows a skeleton until the first slide image has loaded.
 */
export function HeroSlider({ slides }: HeroSliderProps) {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (slides.length === 0) return;
    const id = setInterval(() => {
      if (paused) return;
      setCurrent((c) => (c + 1) % slides.length);
    }, AUTO_ADVANCE_MS);
    return () => clearInterval(id);
  }, [slides.length, paused]);

  const goTo = (i: number) => {
    if (slides.length === 0) return;
    const next = ((i % slides.length) + slides.length) % slides.length;
    setCurrent(next);
  };

  if (slides.length === 0) return null;

  const slide = slides[current];
  const total = slides.length;
  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <section
      className={cn('relative w-full overflow-hidden bg-slate-950 text-white', HERO_HEIGHT_CLASS)}
      aria-label="Hero slider"
      aria-roledescription="carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      {slides.map((s, i) => (
        <img
          key={s.id}
          src={s.image_url || '/placeholder.svg'}
          alt={s.title || `Hero image ${i + 1}`}
          loading={i === 0 ? 'eager' : 'lazy'}
          onLoad={() => setReady(true)}
          onError={() => setReady(true)}
          className={cn(
            'absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-1000 ease-out',
            i === current ? 'opacity-100 scale-105' : 'opacity-0 scale-100'
          )}
        />
      ))}

      <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/50 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />

      <Skeleton
        className={cn(
          'absolute inset-0 z-20 rounded-none transition-opacity duration-700',
          ready ? 'opacity-0 pointer-events-none' : 'opacity-100'
        )}
      >
        <HeroLoader />
      </Skeleton>

      <div className="relative z-10 flex h-full flex-col justify-center">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <div key={current} className="max-w-2xl animate-in fade-in slide-in-from-bottom-4 duration-700">
            <p className="mb-4 inline-flex items-center gap-3 text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase text-white/70">
              <span className="font-mono text-white">{pad(current + 1)}</span>
              <span className="h-px w-8 bg-white/40" />
              <span className="font-mono">{pad(total)}</span>
            </p>
            {slide.title && (
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-[1.05] tracking-tight">
                {slide.title}
              </h1>
            )}
            {slide.subtitle && (
              <p className="mt-5 max-w-xl text-base sm:text-lg text-white/80 leading-relaxed">
                {slide.subtitle}
              </p>
            )}
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/products"
                className="inline-flex items-center justify-center rounded-lg px-5 py-3 bg-primary text-white font-semibold hover:bg-primary-hover transition-colors shadow-sm"
              >
                Browse products
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center rounded-lg px-5 py-3 bg-white/10 text-white font-semibold border border-white/30 hover:bg-white/20 transition-colors backdrop-blur-sm"
              >
                Contact us
              </Link>
            </div>
          </div>
        </div>
      </div>

      {total > 1 && (
        <div className="absolute inset-x-0 bottom-6 z-10">
          <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 sm:px-8">
            <div className="flex items-center gap-2">
              {slides.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => goTo(i)}
                  className={cn(
                    'h-1 rounded-full transition-all duration-500',
                    i === current ? 'w-12 bg-white' : 'w-6 bg-white/35 hover:bg-white/60'
                  )}
                  aria-label={`Go to slide ${i + 1}`}
                  aria-current={i === current}
                />
              ))}
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => goTo(current - 1)}
                className="grid h-11 w-11 place-items-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-md transition hover:bg-white/25"
                aria-label="Previous slide"
              >
                <ArrowLeft size={18} />
              </button>
              <button
                type="button"
                onClick={() => goTo(current + 1)}
                className="grid h-11 w-11 place-items-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-md transition hover:bg-white/25"
                aria-label="Next slide"
              >
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}