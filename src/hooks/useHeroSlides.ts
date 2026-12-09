import { useEffect, useState } from 'react';
import { apiClient } from '@/integrations/api';

export interface HeroSlide {
  id: string;
  image_url: string;
  title?: string | null;
  subtitle?: string | null;
  display_order: number;
  is_active?: boolean;
  created_at?: string;
  updated_at?: string;
}

// Local fallback slides (royalty-free stock images) used only when no DB slides exist.
const DEFAULT_HERO_SLIDES: HeroSlide[] = [
  {
    id: 'default-lab',
    image_url: '/assets/stock/laboratory.jpg',
    title: 'Laboratory Solutions You Can Trust',
    subtitle: 'Reliable reagents, consumables, and diagnostics for modern clinical and research laboratories.',
    display_order: 0,
    is_active: true,
  },
  {
    id: 'default-imaging',
    image_url: '/assets/stock/medical-imaging.jpg',
    title: 'Advanced Diagnostic Imaging',
    subtitle: 'Imaging equipment and support for hospitals and diagnostic centers across East Africa.',
    display_order: 1,
    is_active: true,
  },
  {
    id: 'default-research',
    image_url: '/assets/stock/lab-research.jpg',
    title: 'Precision for Research & Analysis',
    subtitle: 'Quality instruments and supplies that help teams deliver accurate results.',
    display_order: 2,
    is_active: true,
  },
];

/**
 * Fetches active hero slides via the unauthenticated public_read endpoint.
 * Falls back to local stock slides when no DB slides are configured.
 * Admin edits slides in Web Manager; DB slides always take priority.
 */
export const useHeroSlides = () => {
  const [slides, setSlides] = useState<HeroSlide[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    apiClient
      .select<HeroSlide[]>('hero_slides', { is_active: true }, true)
      .then((result) => {
        if (cancelled) return;
        const data = Array.isArray(result.data) ? result.data : [];
        setSlides(data.length > 0 ? data : DEFAULT_HERO_SLIDES);
        setLoading(false);
      })
      .catch((err) => {
        if (cancelled) return;
        setError(err instanceof Error ? err.message : 'Failed to load hero slides');
        setSlides(DEFAULT_HERO_SLIDES);
        setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return { slides, loading, error };
};
