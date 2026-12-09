import { Link } from 'react-router-dom';
import { MapPin, ArrowRight, Sparkles, Wand2, Microscope, LayoutList, Play, ArrowUpRight, ScanLine, Stethoscope, Droplets, ShieldCheck, Users, FlaskConical, Truck } from 'lucide-react';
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
        'Diagnostic laboratory and imaging equipment for healthcare providers across East Africa.',
      keywords: 'laboratory equipment, imaging equipment, CT scanner, X-ray, ultrasound, diagnostics, Kenya, East Africa',
      url: '/',
      image: company.logo_url,
    },
    generateOrganizationSchema(company)
  );

  const featureCards = [
    {
      icon: <FlaskConical className="w-6 h-6" />,
      title: 'Laboratory Supplies',
      desc: 'Reagents, consumables, and diagnostics for modern laboratories.',
      color: 'bg-teal-50 text-teal-700 border-teal-100',
      to: '/products',
    },
    {
      icon: <ScanLine className="w-6 h-6" />,
      title: 'Imaging Equipment',
      desc: 'CT, X-ray, ultrasound, and diagnostic imaging solutions.',
      color: 'bg-sky-50 text-sky-700 border-sky-100',
      to: '/products',
    },
    {
      icon: <Microscope className="w-6 h-6" />,
      title: 'Research Grade',
      desc: 'Precision instruments for research and academic institutions.',
      color: 'bg-emerald-50 text-emerald-700 border-emerald-100',
      to: '/products',
    },
    {
      icon: <Truck className="w-6 h-6" />,
      title: 'Reliable Delivery',
      desc: 'Responsive support and logistics across East Africa.',
      color: 'bg-amber-50 text-amber-700 border-amber-100',
      to: '/contact',
    },
  ];

  const stats = [
    { value: '30+', label: 'Years of experience' },
    { value: '500+', label: 'Clients served' },
    { value: '15,000+', label: 'Products available' },
    { value: '10+', label: 'Countries reached' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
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

      {/* Feature Strip */}
      <section className="py-14 sm:py-16 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featureCards.map((card) => (
              <Link
                key={card.title}
                to={card.to}
                className="group rounded-2xl p-6 bg-white border border-slate-200 hover:border-primary/30 hover:shadow-lg transition-all duration-300"
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 border ${card.color}`}>
                  {card.icon}
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2 group-hover:text-primary transition-colors">
                  {card.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-4">
                  {card.desc}
                </p>
                <span className="inline-flex items-center gap-2 text-sm font-medium text-primary">
                  Learn more
                  <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform duration-200" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Category cards - Laboratory & Imaging */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-10 sm:mb-12">
            <div>
              <p className="text-sm font-semibold tracking-wide uppercase text-primary mb-2">Our departments</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight mb-3">
                Explore our departments
              </h2>
              <p className="text-base sm:text-lg text-slate-600 max-w-2xl">
                Find laboratory and imaging products organized by department.
              </p>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 self-start rounded-lg px-5 py-3 bg-primary text-white font-medium shadow-sm hover:bg-primary-hover transition-colors duration-200"
            >
              View all products
              <ArrowUpRight size={18} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {loading ? (
              <>
                <Skeleton className="h-80 w-full rounded-2xl" />
                <Skeleton className="h-80 w-full rounded-2xl" />
              </>
            ) : categories.length === 0 ? (
              <div className="col-span-2 rounded-2xl p-16 text-center bg-white border border-slate-200">
                <MapPin className="w-12 h-12 mx-auto mb-4 text-slate-300" />
                <p className="text-slate-700 font-medium">No departments available yet.</p>
                <p className="text-slate-500 text-sm mt-1">Please check back soon or contact us for product information.</p>
              </div>
            ) : (
              categories.map((category: WebCategoryForPublic) => (
                <CategoryCard key={category.id} category={category} />
              ))
            )}
          </div>
        </div>
      </section>

      {/* Trust / stats */}
      <section className="py-16 sm:py-20 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <div className="inline-flex items-center gap-2 rounded-full px-4 py-2 bg-primary-light text-primary text-sm font-medium mb-4">
              <ShieldCheck className="w-4 h-4" />
              Trusted healthcare partner
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
              Trusted across East Africa
            </h2>
            <p className="text-slate-600 text-lg">
              Supplying laboratory reagents, instrumentation, and diagnostic equipment
              to hospitals, clinics, universities, and research institutions.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center rounded-2xl bg-slate-50 border border-slate-200 p-6">
                <div className="text-3xl sm:text-4xl font-bold text-primary mb-2">{stat.value}</div>
                <div className="text-sm text-slate-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-slate-500">
            <span>Hospitals</span>
            <span className="text-slate-300">•</span>
            <span>Clinics</span>
            <span className="text-slate-300">•</span>
            <span>Laboratories</span>
            <span className="text-slate-300">•</span>
            <span>Universities</span>
            <span className="text-slate-300">•</span>
            <span>Research institutions</span>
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
    <section className="relative overflow-hidden bg-slate-900 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_rgba(20,184,166,0.25),_transparent_50%),radial-gradient(ellipse_at_bottom_right,_rgba(14,116,144,0.25),_transparent_50%)]" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
        <div className="max-w-3xl">
          <p className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm font-medium text-teal-100 mb-6">
            Laboratory &amp; imaging solutions
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-tight mb-6">
            Reliable diagnostic equipment for{' '}
            <span className="text-teal-300">better care</span>
          </h1>
          <p className="text-lg sm:text-xl text-slate-200 max-w-2xl leading-relaxed mb-8">
            {company.description ||
              `${brand} supplies laboratory reagents, instrumentation, and diagnostic imaging equipment to healthcare providers across East Africa.`}
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              to="/products"
              className="inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3.5 bg-primary text-white font-semibold hover:bg-primary-hover transition-colors shadow-sm"
            >
              Browse products
              <ArrowRight size={18} />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3.5 bg-white/10 text-white font-semibold border border-white/25 hover:bg-white/15 transition-colors"
            >
              Talk to our team
            </Link>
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
  const productCount = (category as any).variant_count ?? 0;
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
      <div className="flex items-center justify-between gap-4 px-6 py-4">
        <span className="text-sm text-slate-600">
          Browse {productCount} {productCount === 1 ? 'product' : 'products'}
        </span>
        <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
          View department
          <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-200" />
        </span>
      </div>
    </Link>
  );
}