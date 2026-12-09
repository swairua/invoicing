import { Link } from 'react-router-dom';
import { ChevronRight, Factory } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useCompanyConfig } from '@/hooks/useCompanyConfig';
import { PublicStats } from '@/hooks/usePublicSiteData';
import { Stat, SectionBadge } from './Stat';

export function HeroSection({ stats }: { stats: PublicStats | undefined }) {
  const company = useCompanyConfig();

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-teal-50/40">
      <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
      <div className="absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-teal-100/60 blur-3xl" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="space-y-6">
            <Badge variant="secondary" className="text-xs font-semibold">
              Serving East Africa
            </Badge>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
              {company.name || 'Diag Solutions Ltd'}
            </h1>
            <p className="text-lg text-slate-600 leading-relaxed">
              {company.description ||
                'Your trusted partner for laboratory reagents, instrumentation, and diagnostic imaging equipment across East Africa.'}
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button asChild size="lg" className="bg-primary hover:bg-primary-hover text-white">
                <Link to="/products">
                  Explore products <ChevronRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-slate-300">
                <Link to="/contact">Talk to us</Link>
              </Button>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 text-center">
            <div className="bg-white/80 rounded-2xl p-6 shadow-sm border border-slate-200">
              <Factory className="h-7 w-7 text-primary mx-auto mb-2" />
              <p className="text-2xl font-bold text-slate-900">
                {stats?.products ?? '—'}
              </p>
              <p className="text-sm text-slate-500">Products in stock</p>
            </div>
            <div className="bg-white/80 rounded-2xl p-6 shadow-sm border border-slate-200">
              <div className="h-7 w-7 text-primary mx-auto mb-2 flex items-center justify-center text-sm font-bold">EA</div>
              <p className="text-2xl font-bold text-slate-900">Regional</p>
              <p className="text-sm text-slate-500">East Africa coverage</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function StatsBand({ stats }: { stats: PublicStats | undefined }) {
  return (
    <section className="py-8 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <Stat number={stats?.products} label="Products stocked" />
      </div>
    </section>
  );
}

export function IntroStrip() {
  const company = useCompanyConfig();
  return (
    <section className="py-12 bg-white border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionBadge>Who we are</SectionBadge>
        <p className="mt-3 max-w-4xl text-slate-600 leading-relaxed">
          {company.description ||
            `${company.name || 'Diag Solutions Ltd'} supplies laboratory and imaging equipment to hospitals, clinics, universities, research, and industrial clients across East Africa.`}
        </p>
      </div>
    </section>
  );
}
