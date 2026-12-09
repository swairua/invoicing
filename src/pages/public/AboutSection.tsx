import { Card, CardContent } from '@/components/ui/card';
import { Mail, MapPin, Phone, Globe, Target, Eye, Award, Handshake, CheckCircle2, Sparkles, Shield, Heart, Users, Megaphone, Leaf } from 'lucide-react';
import { useCompanyConfig } from '@/hooks/useCompanyConfig';
import { VALUES, VISION, MISSION, EXPERTISE, SERVICES_TO_PARTNERS, CUSTOMER_BENEFITS, TEAM } from './public-site-data';
import { SectionBadge } from './Stat';

function ValueIcon({ icon }: { icon: string }) {
  const className = 'h-6 w-6 text-primary';
  switch (icon) {
    case 'shield':
      return <Shield className={className} />;
    case 'sparkles':
      return <Sparkles className={className} />;
    case 'heart':
      return <Heart className={className} />;
    case 'users':
      return <Users className={className} />;
    case 'megaphone':
      return <Megaphone className={className} />;
    case 'leaf':
      return <Leaf className={className} />;
    default:
      return <CheckCircle2 className={className} />;
  }
}

export function AboutSection() {
  const company = useCompanyConfig();
  const brand = company.name || 'Diag Solutions Ltd';
  const location = [company.city, company.country].filter(Boolean).join(', ');

  return (
    <section id="about" className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div className="space-y-6">
            <SectionBadge>About us</SectionBadge>
            <h2 className="text-3xl font-bold text-slate-900">{brand}</h2>
            <div className="space-y-4 text-slate-600 leading-relaxed">
              <p>
                {company.description ||
                  `${brand} supplies laboratory and imaging equipment to hospitals, clinics, universities, research, and industrial clients across East Africa.`}
              </p>
              <p>
                We focus on reliable products, practical guidance, and responsive support so healthcare and laboratory teams can work with confidence.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {location && (
                <div className="flex items-start gap-3">
                  <Globe className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <p className="font-semibold text-slate-900">Region</p>
                    <p className="text-slate-600">{location}</p>
                  </div>
                </div>
              )}
              {company.website && (
                <div className="flex items-start gap-3">
                  <Globe className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <p className="font-semibold text-slate-900">Website</p>
                    <p className="text-slate-600 break-all">{company.website.replace(/^https?:\/\//, '')}</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="grid gap-4">
            <Card className="border border-slate-200">
              <CardContent className="p-6">
                <h3 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-primary" />
                  Address
                </h3>
                <address className="not-italic text-slate-600 space-y-1">
                  {company.address ? <p>{company.address}</p> : <p className="text-slate-400">Address not configured</p>}
                  {(company.city || company.state || company.postal_code || company.country) && (
                    <p>{[company.city, company.state, company.postal_code, company.country].filter(Boolean).join(', ')}</p>
                  )}
                </address>
              </CardContent>
            </Card>
            <Card className="border border-slate-200">
              <CardContent className="p-6">
                <h3 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
                  <Phone className="h-5 w-5 text-primary" />
                  Contact details
                </h3>
                <div className="space-y-2 text-slate-600">
                  {company.phone && (
                    <p className="flex items-center gap-2">
                      <Phone className="h-4 w-4 text-slate-400" />
                      <a href={`tel:${company.phone}`} className="hover:text-primary transition-colors">{company.phone}</a>
                    </p>
                  )}
                  {company.email && (
                    <p className="flex items-center gap-2">
                      <Mail className="h-4 w-4 text-slate-400" />
                      <a href={`mailto:${company.email}`} className="hover:text-primary transition-colors break-all">{company.email}</a>
                    </p>
                  )}
                  {!company.phone && !company.email && <p className="text-slate-400">Contact details not configured</p>}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ValuesSection() {
  if (VALUES.length === 0) return null;
  return (
    <section className="py-16 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <SectionBadge>Our values</SectionBadge>
          <h2 className="text-3xl font-bold text-slate-900 mt-2">Values &amp; strengths</h2>
          <p className="text-slate-600 mt-4">
            The principles that guide how we serve our customers and partners.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {VALUES.map((v) => (
            <Card key={v.label} className="border border-slate-200 bg-white hover:shadow-sm transition-shadow">
              <CardContent className="p-6">
                <div className="w-11 h-11 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <ValueIcon icon={v.icon} />
                </div>
                <h3 className="font-semibold text-slate-900 mb-2">{v.label}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{v.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

export function VisionMissionSection() {
  return (
    <section className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <SectionBadge>Our vision &amp; mission</SectionBadge>
          <h2 className="text-3xl font-bold text-slate-900 mt-2">Built for reliable healthcare support</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card className="border border-slate-200">
            <CardContent className="p-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-11 w-11 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Eye className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900">Our Vision</h3>
              </div>
              <ul className="space-y-3 text-slate-600">
                {VISION.map((item, i) => (
                  <li key={i} className="flex gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
          <Card className="border border-slate-200">
            <CardContent className="p-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-11 w-11 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Target className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900">Our Mission</h3>
              </div>
              <p className="text-slate-600 leading-relaxed">{MISSION}</p>

              <div className="flex items-center gap-3 mt-8 mb-3">
                <div className="h-11 w-11 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Award className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">Our Expertise</h3>
              </div>
              <p className="text-slate-600 leading-relaxed">{EXPERTISE}</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

function WhyCard({ data }: { data: typeof SERVICES_TO_PARTNERS }) {
  return (
    <Card className="border border-slate-200 h-full">
      <CardContent className="p-8">
        <div className="flex items-center gap-3 mb-4">
          <div className="h-11 w-11 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
            <Handshake className="h-6 w-6 text-primary" />
          </div>
          <h3 className="text-2xl font-bold text-slate-900">{data.heading}</h3>
        </div>
        <p className="text-slate-600 leading-relaxed mb-5">{data.intro}</p>
        <ul className="space-y-3">
          {data.items.map((item, i) => (
            <li key={i} className="flex gap-3 text-slate-600">
              <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}

export function WhyHaemoneticsSection() {
  const company = useCompanyConfig();
  const name = company.name || 'us';
  return (
    <section className="py-16 sm:py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <SectionBadge>Why {name}</SectionBadge>
          <h2 className="text-3xl font-bold text-slate-900 mt-2">Why partner with us</h2>
          <p className="text-slate-600 mt-4">
            We focus on dependable supply, practical support, and long-term relationships.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <WhyCard data={SERVICES_TO_PARTNERS} />
          <WhyCard data={CUSTOMER_BENEFITS} />
        </div>
      </div>
    </section>
  );
}
