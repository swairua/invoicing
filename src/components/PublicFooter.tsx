import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, ArrowRight } from 'lucide-react';
import { getProductBySlug } from '@/data/products';
import { useCompanyConfig } from '@/hooks/useCompanyConfig';

interface ProductCategory {
  name?: string;
  icon?: string;
  description?: string;
  slug?: string;
}

interface PublicFooterProps {
  productCategories?: (ProductCategory | string)[];
}

export const PublicFooter = ({ productCategories = [] }: PublicFooterProps) => {
  const company = useCompanyConfig();
  const getCategoryName = (category: ProductCategory | string): string => {
    return typeof category === 'string' ? category : category.name || '';
  };

  const getProductSlug = (category: string) => {
    const product = getProductBySlug(category.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''));
    return product?.slug || category.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  };

  const quickLinks = [
    { label: 'Home', to: '/' },
    { label: 'Products', to: '/products' },
    { label: 'About Us', to: '/about-us' },
    { label: 'Contact', to: '/contact' },
  ];

  return (
    <footer className="bg-slate-950 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              {company.logo_url ? (
                <img
                  src={company.logo_url}
                  alt={company.name || 'Company logo'}
                  className="h-14 w-auto object-contain bg-white/95 rounded-md p-1.5"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = 'none';
                  }}
                />
              ) : null}
              <span className="text-lg font-semibold text-white">{company.name || 'Diag Solutions Ltd'}</span>
            </div>
            <p className="text-sm leading-relaxed text-slate-400 max-w-sm">
              {company.description || 'Supplying laboratory and imaging equipment to healthcare providers across East Africa.'}
            </p>
          </div>

          {/* Products / Departments */}
          <div>
            <h3 className="text-sm font-semibold text-white tracking-wide uppercase mb-4">Products</h3>
            <ul className="space-y-3 text-sm">
              {productCategories.length > 0 ? (
                <>
                  {productCategories.slice(0, 6).map((cat) => {
                    const catName = getCategoryName(cat);
                    return (
                      <li key={catName}>
                        <Link
                          to={`/products/${getProductSlug(catName)}`}
                          className="text-slate-400 hover:text-white transition-colors inline-flex items-center gap-1"
                        >
                          {catName}
                        </Link>
                      </li>
                    );
                  })}
                </>
              ) : (
                <>
                  <li>
                    <Link to="/products" className="text-slate-400 hover:text-white transition-colors">
                      Laboratory Equipment
                    </Link>
                  </li>
                  <li>
                    <Link to="/products" className="text-slate-400 hover:text-white transition-colors">
                      Imaging Equipment
                    </Link>
                  </li>
                </>
              )}
              <li className="pt-1">
                <Link to="/products" className="text-primary hover:text-teal-300 font-medium inline-flex items-center gap-1.5 transition-colors">
                  View all products <ArrowRight size={14} />
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-sm font-semibold text-white tracking-wide uppercase mb-4">Company</h3>
            <ul className="space-y-3 text-sm">
              {quickLinks.map((item) => (
                <li key={item.to + item.label}>
                  <Link to={item.to} className="text-slate-400 hover:text-white transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold text-white tracking-wide uppercase mb-4">Contact</h3>
            <ul className="space-y-4 text-sm">
              {(company.address || company.city || company.country) && (
                <li className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 mt-0.5 text-primary flex-shrink-0" />
                  <span className="text-slate-400">
                    {[company.address, company.city, company.state, company.postal_code, company.country].filter(Boolean).join(', ')}
                  </span>
                </li>
              )}
              {company.phone && (
                <li className="flex items-start gap-3">
                  <Phone className="w-4 h-4 mt-0.5 text-primary flex-shrink-0" />
                  <a href={`tel:${company.phone}`} className="text-slate-400 hover:text-white transition-colors">
                    {company.phone}
                  </a>
                </li>
              )}
              {company.email && (
                <li className="flex items-start gap-3">
                  <Mail className="w-4 h-4 mt-0.5 text-primary flex-shrink-0" />
                  <a href={`mailto:${company.email}`} className="text-slate-400 hover:text-white transition-colors break-all">
                    {company.email}
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} {company.name || 'Diag Solutions Ltd'}. All rights reserved.
          </p>
          {company.website && (
            <a
              href={company.website.startsWith('http') ? company.website : `https://${company.website}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-slate-500 hover:text-white transition-colors"
            >
              {company.website.replace(/^https?:\/\//, '')}
            </a>
          )}
        </div>
      </div>
    </footer>
  );
};
