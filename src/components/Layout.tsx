import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import { useScrollHeader } from '@/hooks/useScrollHeader';
import { SITE_DATA } from '@/config/siteData';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/servizi', label: 'Servizi' },
  { to: '/contatti', label: 'Contatti' },
];

interface LayoutProps {
  children: React.ReactNode;
  transparentHeader?: boolean;
}

export function Layout({ children, transparentHeader = false }: LayoutProps) {
  const scrolled = useScrollHeader(60);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => setMenuOpen(false), [location]);

  const isTransparent = transparentHeader && !scrolled && !menuOpen;

  return (
    <>
      <header className={`header-base ${isTransparent ? 'header-transparent' : 'header-scrolled'}`}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex h-16 items-center justify-between">
            <Link to="/" className="text-lg font-semibold tracking-tight">
              Dott.ssa Rosaria Pace
            </Link>
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map(link => (
                <Link key={link.to} to={link.to} className="nav-link text-sm font-medium pb-0.5">
                  {link.label}
                </Link>
              ))}
              <a href={`tel:${SITE_DATA.phone}`} className="header-cta inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors">
                <Phone size={14} />
                Chiama
              </a>
            </nav>
            <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden p-2" aria-label="Menu di navigazione">
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
        <div className={`md:hidden overflow-hidden transition-all duration-300 bg-card ${menuOpen ? 'max-h-64 border-t border-border' : 'max-h-0'}`}>
          <div className="px-4 py-4 space-y-3">
            {navLinks.map(link => (
              <Link key={link.to} to={link.to} className="block text-sm font-medium text-foreground py-2">
                {link.label}
              </Link>
            ))}
            <a href={`tel:${SITE_DATA.phone}`} className="inline-flex items-center gap-2 text-sm font-medium text-primary py-2">
              <Phone size={14} />
              {SITE_DATA.phoneFormatted}
            </a>
          </div>
        </div>
      </header>
      <main>{children}</main>
      <footer className="bg-muted py-16">
        <div className="mx-auto max-w-xl px-4">
          <div className="rounded-2xl bg-card p-8 text-center shadow-sm border border-border">
            <p className="text-lg font-semibold text-foreground">{SITE_DATA.name}</p>
            <p className="mt-1 text-sm text-muted-foreground">{SITE_DATA.subtitle}</p>
            <div className="mt-4 space-y-1 text-sm text-muted-foreground">
              <p>{SITE_DATA.address.full}</p>
              <p>
                <a href={`tel:${SITE_DATA.phone}`} className="text-primary hover:underline">
                  {SITE_DATA.phoneFormatted}
                </a>
              </p>
            </div>
            <p className="mt-4 text-xs text-muted-foreground">P.IVA: {SITE_DATA.piva}</p>
            <div className="mt-4 flex justify-center gap-4 text-xs">
              <Link to="/privacy" className="text-muted-foreground hover:text-primary transition-colors">
                Privacy Policy
              </Link>
              <Link to="/cookie" className="text-muted-foreground hover:text-primary transition-colors">
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

export default Layout;
