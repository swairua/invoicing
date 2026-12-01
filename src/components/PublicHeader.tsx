import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { BiolegendLogo } from '@/components/ui/biolegend-logo';

interface PublicHeaderProps {
  currentPage?: string;
}

const navigationItems = [
  { key: 'home', label: 'Home', to: '/' },
  { key: 'about', label: 'About Us', to: '/about-us' },
  { key: 'products', label: 'Our Products', to: '/products' },
  { key: 'contact', label: 'Talk to us', to: '/contact' },
];

const navPillClass = (active: boolean) =>
  `transition-all duration-300 font-semibold px-5 py-2.5 rounded-xl border ${
    active
      ? 'bg-primary text-white border-primary shadow-[0_0_20px_rgba(139,92,246,0.35)]'
      : 'bg-white/70 backdrop-blur-sm border-white/50 text-gray-700 hover:text-primary hover:bg-gray-50 hover:shadow-md'
  }`;

const mobileLinkClass =
  'w-full text-left px-5 py-3 text-gray-700 hover:bg-primary/50 hover:text-primary rounded-xl font-medium transition-all duration-200';

export function PublicHeader({ currentPage }: PublicHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/30 bg-white/60 backdrop-blur-md bg-gradient-to-b from-white/70 via-white/50 to-transparent shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center h-16 sm:h-20 gap-8 relative z-20">
          <Link to="/" className="flex-shrink-0 group">
            <BiolegendLogo size="lg" showText={true} />
          </Link>

          <nav className="hidden md:flex items-center space-x-6 ml-auto">
            {navigationItems.map((item) => (
              <Link
                key={item.key}
                to={item.to}
                className={navPillClass(currentPage === item.key)}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <button
            className="md:hidden ml-auto w-10 h-10 rounded-xl bg-white/80 backdrop-blur-sm border border-white/60 flex items-center justify-center hover:bg-gray-100 transition-all duration-200"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6 text-gray-700" /> : <Menu className="w-6 h-6 text-gray-700" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden rounded-2xl bg-white/95 backdrop-blur-xl border border-white/60 shadow-2xl mt-2">
            <div className="p-4 space-y-2">
              {navigationItems.map((item) => (
                <Link
                  key={item.key}
                  to={item.to}
                  onClick={() => setMobileMenuOpen(false)}
                  className={mobileLinkClass}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
