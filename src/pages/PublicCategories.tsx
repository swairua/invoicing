import { Link } from 'react-router-dom';
import { MapPin, ArrowRight, Sparkles, Wand2, Microscope, LayoutList, Play, ArrowUpRight, ScanLine, Stethoscope, Droplets, ShieldCheck, Users } from 'lucide-react';
import { useWebCategories } from '@/hooks/useWebCategories';
import type { WebCategoryForPublic } from '@/services/webManagerService';
import { useHeroSlides } from '@/hooks/useHeroSlides';
import { HeroSlider, HeroLoader, HERO_HEIGHT_CLASS } from '@/components/HeroSlider';
import { useCompanyConfig } from '@/hooks/useCompanyConfig';
import { useSEO } from '@/hooks/useSEO';
import { generateOrganizationSchema } from '@/utils/seoHelpers';
import { PublicHeader } from '@/components/PublicHeader';
import { PublicFooter } from '@/components/PublicFooter';
import { Skeleton } from '@/components/ui/skeleton';

/**
 * Public website landing at "/" - Laboratory & Imaging entry point.
 */
export default function PublicCategories() {
  const company = useCompanyConfig();
  const brand = company.name || 'Diag Solutions Ltd';
  const { categories, loading } = useWebCategories();
  const { slides, loading: slidesLoading } = useHeroSlides();

  useSEO(
    {
      title: `${brand} | Laboratory & Imaging Equipment`,
      description:
        'Diagnostic laboratory and imaging equipment for East African healthcare.',
      keywords: 'laboratory equipment, imaging equipment, CT scanner, X-ray, ultrasound, diagnostics',
      url: '/',
      image: company.logo_url,
    },
    generateOrganizationSchema(company)
  );

  const featureCards = [
    {
      icon: <Sparkles className="w-6 h-6" />,
      title: 'Laboratory Supplies',
      desc: 'Reagents, consumables and diagnostics for modern labs.',
      color: 'bg-blue-50 text-blue-600',
      to: '/products',
    },
    {
      icon: <LayoutList className="w-6 h-6" />,
      title: 'Imaging Equipment',
      desc: 'CT Scan, X-Ray, ultrasound and diagnostic imaging.',
      color: 'bg-purple-50 text-purple-600',
      to: '/products',
    },
    {
      icon: <Microscope className="w-6 h-6" />,
      title: 'Research Grade',
      desc: 'Precision instruments for research and academia.',
      color: 'bg-green-50 text-green-600',
      to: '/products',
    },
    {
      icon: <Wand2 className="w-6 h-6" />,
      title: 'Fast Delivery',
      desc: 'Reliable logistics across East Africa.',
      color: 'bg-orange-50 text-orange-600',
      to: '/contact',
    },
  ];

  const stats = [
    { value: '30+', label: 'Years of Service' },
    { value: '500+', label: 'Healthcare Partners' },
    { value: '15000+', label: 'Products in Stock' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-primary/30 selection:text-primary">
      <PublicHeader currentPage="home" />

      {slidesLoading ? (
        <Skeleton className={`w-full rounded-none ${HERO_HEIGHT_CLASS}`}>
          <HeroLoader />
        </Skeleton>
      ) : slides.length === 0 ? (
        <StaticHero brand={brand} company={company} />
      ) : (
        <HeroSlider slides={slides} />
      )}

      <section className="py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featureCards.map((card) => (
              <Link
                key={card.title}
                to={card.to}
                className="group rounded-2xl p-6 bg-white border border-gray-200 shadow-sm transition-[box-shadow,border-color] duration-300 hover:border-primary/60 hover:shadow-[0_0_0_1px_hsl(var(--primary)/0.5),0_0_28px_hsl(var(--primary)/0.25)]"
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 ${card.color}`}>
                  {card.icon}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-primary transition-colors duration-300">
                  {card.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {card.desc}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-12 sm:pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-8">
            <div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight mb-2">
                Explore Our{' '}
                <span className="bg-gradient-to-r from-primary via-indigo-600 to-pink-500 bg-clip-text text-transparent">
                  Departments
                </span>
              </h2>
              <p className="text-base sm:text-lg text-gray-600 max-w-xl">
                Laboratory and imaging products grouped under your departments.
              </p>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 self-start sm:self-auto rounded-xl px-5 py-3 bg-primary text-white font-semibold shadow-sm hover:shadow-[0_0_20px_hsl(var(--primary)/0.35)] transition-all duration-300"
            >
              View All Departments
              <ArrowUpRight size={18} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {loading ? (
              <>
                <Skeleton className="h-64 sm:h-80 w-full rounded-3xl" />
                <Skeleton className="h-64 sm:h-80 w-full rounded-3xl" />
              </>
            ) : categories.length === 0 ? (
              <div className="md:col-span-2 rounded-3xl p-16 text-center bg-white border border-gray-200 shadow-sm">
                <MapPin className="w-12 h-12 mx-auto mb-4 opacity-30 text-gray-400" />
                <p className="text-gray-500">No active departments yet.</p>
              </div>
            ) : (
              categories.map((category: WebCategoryForPublic) => (
                <CategoryCard key={category.id} category={category} />
              ))
            )}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight mb-3">
              Trusted Across East Africa
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Supplying laboratory reagents, instrumentation and diagnostic equipment
              to hospitals, universities, research and industrial clients.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
            {stats.map((stat) => (
              <div key={stat.label} className="rounded-2xl bg-slate-50 border border-gray-200 p-6 text-center">
                <div className="text-4xl font-extrabold text-primary mb-1">{stat.value}</div>
                <p className="text-sm font-medium text-gray-600">{stat.label}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-2 text-gray-500 text-xs font-semibold uppercase tracking-widest">
            <span className="px-3 py-1.5 rounded-full bg-slate-100">Hospitals</span>
            <span className="px-3 py-1.5 rounded-full bg-slate-100">Clinics</span>
            <span className="px-3 py-1.5 rounded-full bg-slate-100">Labs</span>
            <span className="px-3 py-1.5 rounded-full bg-slate-100">Universities</span>
          </div>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}

function StaticHero({
  brand,
  company,
}: {
  brand: string;
  company: ReturnType<typeof useCompanyConfig>;
}) {
  return (
    <section className="relative pt-20 sm:pt-24 pb-16 sm:pb-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/40 via-purple-500/20 to-transparent -z-10" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 sm:gap-16 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-xl px-4 py-2 bg-white/80 backdrop-blur-sm border border-white/60 text-primary font-bold text-sm shadow-sm">
              <Sparkles size={16} /> New Collection 2026
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 tracking-tight leading-tight">
              <span className="block">Advanced {brand}</span>{' '}
              <span className="block bg-gradient-to-r from-primary via-indigo-600 to-pink-500 bg-clip-text text-transparent">
                Laboratory & Imaging
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 max-w-lg leading-relaxed">
              {company.description ||
                'Trusted diagnostic equipment across East Africa. Choose a department below to explore its complete range.'}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link
                to="/products"
                className="group relative px-8 py-4 rounded-2xl bg-gradient-to-r from-primary via-indigo-600 to-purple-600 text-white font-bold text-lg shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all duration-300 overflow-hidden"
              >
                <span className="relative z-10">Browse Departments</span>
                <div className="absolute inset-0 bg-white/20 group-hover:bg-white/30 transition-all duration-300" />
              </Link>
              <Link
                to="/about-us"
                className="group px-8 py-4 rounded-2xl bg-white/90 backdrop-blur-sm border border-white/70 text-primary font-bold text-lg shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all duration-300 hover:bg-white"
              >
                Learn More
              </Link>
            </div>
          </div>
          <div className="flex justify-center">
            <div className="relative rounded-[2rem] p-[8px] bg-gradient-to-r from-blue-500 to-purple-500 shadow-2xl">
              <div className="relative rounded-[1.8rem] bg-white/90 backdrop-blur-md p-8 sm:p-12 shadow-inner overflow-hidden">
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 p-4 rounded-2xl bg-gray-50 border border-gray-100">
                      <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600">
                        <Microscope size={20} />
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Laboratory</p>
                        <p className="text-lg font-bold text-gray-900">Reagents & Consumables</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-4 rounded-2xl bg-purple-50 border border-purple-100">
                      <div className="w-10 h-10 rounded-xl bg-purple-100 flex items-center justify-center text-purple-600">
                        <LayoutList size={20} />
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Imaging</p>
                        <p className="text-lg font-bold text-gray-900">CT • X-Ray • Ultrasound</p>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 p-4 rounded-2xl bg-green-50 border border-green-100">
                      <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center text-green-600">
                        <Wand2 size={20} />
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Research</p>
                        <p className="text-lg font-bold text-gray-900">Instruments</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-4 rounded-2xl bg-orange-50 border border-orange-100">
                      <div className="w-10 h-10 rounded-xl bg-orange-100 flex items-center justify-center text-orange-600">
                        <Play size={20} />
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Delivery</p>
                        <p className="text-lg font-bold text-gray-900">East Africa Wide</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CategoryCard({ category }: { category: WebCategoryForPublic }) {
  const categoryIconMap: Record<string, React.ReactNode> = {
    'laboratory': <Microscope className="w-8 h-8" />,
    'imaging': <ScanLine className="w-8 h-8" />,
    'infection-control': <ShieldCheck className="w-8 h-8" />,
    'hospital-equipments': <Stethoscope className="w-8 h-8" />,
    'hospital-instruments': <Wand2 className="w-8 h-8" />,
    'hospital-furniture': <Users className="w-8 h-8" />,
    'hospital-linen': <Droplets className="w-8 h-8" />,
    'ppe': <ShieldCheck className="w-8 h-8" />,
    'others': <LayoutList className="w-8 h-8" />,
  };
  const icon = categoryIconMap[category.slug] || <LayoutList className="w-8 h-8" />;
  const image = category.image_path;
  return (
    <Link
      to={`/products/${category.slug}`}
      className="group relative rounded-3xl overflow-hidden bg-white border border-gray-200 shadow-sm transition-[box-shadow,border-color] duration-500 hover:border-primary/60 hover:shadow-[0_0_0_1px_hsl(var(--primary)/0.5),0_0_32px_hsl(var(--primary)/0.25)]"
    >
      <div className="relative h-64 sm:h-80 overflow-hidden">
        {image ? (
          <img
            src={image}
            alt={category.name}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary/10 via-indigo-50 to-pink-50 text-primary">
            <div className="w-20 h-20 rounded-3xl bg-white shadow-md flex items-center justify-center">
              {icon}
            </div>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900/85 via-gray-900/20 to-transparent p-6 sm:p-8 flex flex-col justify-end">
          <h3 className="text-2xl sm:text-3xl font-bold text-white mb-1">
            {category.name}
          </h3>
          {category.description && (
            <p className="text-sm sm:text-base text-gray-200 mt-1 max-w-lg line-clamp-2">
              {category.description}
            </p>
          )}
          <div className="mt-4 flex items-center gap-2 text-white font-semibold text-sm opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
            Browse
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-300" />
          </div>
        </div>
        {category.variant_count != null && (
          <div className="absolute top-4 left-4 z-10 inline-flex items-center px-3 py-1.5 rounded-full bg-white/95 text-sm font-semibold text-primary shadow-sm">
            {category.variant_count} items
          </div>
        )}
      </div>
    </Link>
  );
}
