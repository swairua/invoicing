import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { PublicHeader } from '@/components/PublicHeader';
import { PublicFooter } from '@/components/PublicFooter';
import { BreadcrumbNav } from '@/components/ui/breadcrumb-nav';
import { useSEO } from '@/hooks/useSEO';
import { generateWebPageSchema, useBreadcrumbSchema } from '@/utils/seoHelpers';
import { useWebCategories } from '@/hooks/useWebCategories';
import { useCompanyConfig } from '@/hooks/useCompanyConfig';

const values = [
  {
    title: 'Quality & Reliability',
    description: 'Commitment to excellence by ensuring all products meet the highest standards of quality and safety. We deliver consistent, dependable healthcare solutions that professionals can trust.',
    path: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z',
  },
  {
    title: 'Integrity',
    description: 'Conducting business with honesty, transparency, and ethical standards. We strictly adhere to all relevant regulations, laws, and industry standards in the medical and safety sectors.',
    path: 'M13 10V3L4 14h7v7l9-11h-7z',
  },
  {
    title: 'Customer Focus',
    description: 'Prioritizing the needs and satisfaction of healthcare providers and patients. We offer responsive support and provide customized solutions tailored to specific client requirements.',
    path: 'M17 20h5v-2a3 3 0 00-5.856-1.487M15 10a3 3 0 11-6 0 3 3 0 016 0zM5 20h10a2 2 0 002-2v-2a3 3 0 00-3-3H5a3 3 0 00-3 3v2a2 2 0 002 2z',
  },
  {
    title: 'Innovation & Sustainability',
    description: 'Continuously seeking ways to innovate and improve products and services. We embrace modern, effective solutions and support long-term, responsible healthcare systems that advance the industry.',
    path: 'M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5-5l-3 3',
  },
  {
    title: 'Safety',
    description: 'Ensuring all products are safe for use and protect both patient care and healthcare worker safety. We provide equipment and PPEs that prevent harm and contribute positively to healthcare environments.',
    path: 'M9 12l2 2 4-4m7 0a9 9 0 11-18 0 9 9 0 0118 0z',
  },
  {
    title: 'Collaboration & Professionalism',
    description: 'Building strong, mutually beneficial partnerships with suppliers, customers, and industry partners. We maintain high levels of expertise and professionalism in all interactions, treating all stakeholders with respect.',
    path: 'M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4',
  },
];

const stats = [
  { value: '30+', label: 'Years of Service' },
  { value: '500+', label: 'Healthcare Partners' },
  { value: '15000+', label: 'Products in Stock' },
];

export default function AboutUs() {
  const { categories } = useWebCategories();
  const companyConfig = useCompanyConfig();

  useSEO(
    {
      title: `About ${companyConfig.name}`,
      description: `Learn about ${companyConfig.name}, our journey, mission, and commitment to healthcare excellence. Over 10 years of trusted service in medical supplies and hospital equipment distribution.`,
      keywords: 'about company, healthcare distributor, medical supplies, hospital equipment, Africa',
      url: '/about-us',
    },
    generateWebPageSchema({
      title: `About ${companyConfig.name}`,
      description: 'Learn about our company, mission, and commitment to healthcare excellence',
      url: '/about-us',
    }, companyConfig)
  );

  useBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'About Us', url: '/about-us' }
  ], companyConfig);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-primary/30 selection:text-primary">
      <PublicHeader currentPage="about" />

      <BreadcrumbNav items={[{ label: 'About Us', href: '/about-us' }]} />

      <section className="relative overflow-hidden py-8 sm:py-10">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/10 to-transparent -z-10" />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight mb-2">
            About{' '}
            <span className="bg-gradient-to-r from-primary via-indigo-600 to-pink-500 bg-clip-text text-transparent">
              {companyConfig.name}
            </span>
          </h1>
          <p className="text-base sm:text-lg text-gray-600">
            Learn about our journey, mission, and commitment to healthcare excellence
          </p>
        </div>
      </section>

      <section className="pb-12 sm:pb-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-5 gap-6">
            <div className="md:col-span-3 bg-white rounded-3xl border border-gray-200 shadow-sm p-6 sm:p-8">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">Our Story</h2>
              <div className="space-y-4 text-gray-700 leading-relaxed">
                <p>
                  With over 10 years of trusted service, {companyConfig.name} has been a leading distributor of critical care, hospital consumables, and furniture. What started as a small operation has grown into a leading healthcare solutions provider across Africa.
                </p>
                <p>
                  Our journey is built on the foundation of quality, reliability, and a deep commitment to improving healthcare delivery. We understand the challenges faced by hospitals and healthcare facilities, and we're dedicated to providing solutions that make a difference.
                </p>
                <p>
                  Today, we work with hundreds of healthcare institutions, from small clinics to large teaching hospitals, ensuring they have access to the best medical supplies and equipment at competitive prices.
                </p>
              </div>
            </div>
            <div className="md:col-span-2 rounded-3xl bg-gradient-to-br from-primary to-indigo-600 text-white p-6 sm:p-8 shadow-lg grid grid-cols-1 gap-6 content-center">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-4xl sm:text-5xl font-extrabold mb-1">{stat.value}</div>
                  <p className="text-white/80 font-medium">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="pb-12 sm:pb-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 text-center">Our Mission & Vision</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-200 shadow-sm">
              <h3 className="text-xl font-bold text-primary mb-3">Mission</h3>
              <p className="text-gray-700 leading-relaxed">
                Our Mission: Driving healthcare forward with reliable, innovative, and sustainable medical supply solutions.
              </p>
            </div>
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-200 shadow-sm">
              <h3 className="text-xl font-bold text-primary mb-3">Vision</h3>
              <p className="text-gray-700 leading-relaxed">
                Our Vision: Leading the delivery of trusted healthcare solutions across Africa.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-12 sm:pb-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 text-center">Our Core Values</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {values.map((value) => (
              <div
                key={value.title}
                className="group bg-white p-6 rounded-2xl border border-gray-200 shadow-sm transition-[box-shadow,border-color] duration-300 hover:border-primary/60 hover:shadow-[0_0_0_1px_hsl(var(--primary)/0.5),0_0_28px_hsl(var(--primary)/0.25)]"
              >
                <div className="w-11 h-11 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                  <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={value.path} />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{value.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-12 sm:pb-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-white border border-gray-200 shadow-sm p-8 sm:p-10 text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">Ready to Partner With Us?</h2>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-white font-semibold rounded-xl px-8">
                <Link to="/contact">Get in Touch</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-xl px-8 font-semibold border-gray-200 hover:bg-primary hover:text-white">
                <Link to="/products">Browse Products</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <PublicFooter productCategories={categories} />
    </div>
  );
}
