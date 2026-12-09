import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCompanyConfig } from '@/hooks/useCompanyConfig';
import { cn } from '@/lib/utils';

interface PublicHeaderProps {
  currentPage?: string;
}

const NAV = [
  { label: 'Home', href: '/', key: 'home' },
  { label: 'Products', href: '/products', key: 'products' },
  { label: 'About', href: '/about-us', key: 'about' },
  { label: 'Contact', href: '/contact', key: 'contact' },
];

export function PublicHeader({ currentPage }: PublicHeaderProps) {
  const company = useCompanyConfig();
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const isActive = (item: (typeof NAV)[number]) => {
    if (currentPage) return currentPage === item.key;
    if (item.href === '/') return location.pathname === '/' || location.pathname === '/home';
    return location.pathname.startsWith(item.href);
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 sm:h-24 items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-3 min-w-0" aria-label={`${company.name || 'Home'} home`}>
            {company.logo_url ? (
              <img
                src={company.logo_url}
                alt={company.name || 'Company logo'}
                className="h-14 sm:h-20 w-auto object-contain flex-shrink-0"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = 'none';
                }}
              />
            ) : (
              <div className="h-14 w-14 sm:h-20 sm:w-20 rounded-xl bg-primary flex items-center justify-center text-white font-bold text-2xl flex-shrink-0">
                {(company.name || 'D').charAt(0).toUpperCase()}
              </div>
            )}
            <span className="text-xl sm:text-2xl font-bold text-slate-900 truncate">
              {company.name || 'Diag Solutions Ltd'}
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-1" aria-label="Primary navigation">
            {NAV.map((item) => {
              const active = isActive(item);
              const isContact = item.key === 'contact';
              return (
                <Link
                  key={item.key}
                  to={item.href}
                  className={cn(
                    'px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200',
                    isContact
                      ? active
                        ? 'bg-primary text-white shadow-sm'
                        : 'bg-primary text-white hover:bg-primary-hover shadow-sm'
                      : active
                        ? 'text-primary bg-primary-light'
                        : 'text-slate-700 hover:text-primary hover:bg-slate-50'
                  )}
                >
                  <span className="inline-flex items-center gap-2">
                    {isContact && <Phone className="h-4 w-4" />}
                    {item.label}
                  </span>
                </Link>
              );
            })}
          </nav>

          <Button
            variant="ghost"
            size="icon"
            className="md:hidden text-slate-700"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="public-mobile-nav"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {open && (
        <div id="public-mobile-nav" className="md:hidden border-t border-slate-200 bg-white">
          <nav className="max-w-7xl mx-auto px-4 py-3 space-y-1" aria-label="Mobile navigation">
            {NAV.map((item) => {
              const active = isActive(item);
              return (
                <Link
                  key={item.key}
                  to={item.href}
                  className={cn(
                    'block px-4 py-3 rounded-lg text-base font-medium transition-colors',
                    active
                      ? 'text-primary bg-primary-light'
                      : 'text-slate-700 hover:text-primary hover:bg-slate-50'
                  )}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
