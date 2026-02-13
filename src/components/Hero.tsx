import { ArrowRight, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SITE_DATA } from '@/config/siteData';
import heroImage from '@/assets/hero.jpg';

export function Hero() {
  return (
    <section className="hero-gradient relative overflow-hidden">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid min-h-[85vh] items-center gap-12 py-24 pt-28 md:grid-cols-2">
          <div>
            <p className="reveal text-sm font-medium uppercase tracking-widest text-primary-foreground/70">
              {SITE_DATA.subtitle}
            </p>
            <h1 className="reveal reveal-delay-1 mt-4 text-4xl font-bold leading-tight text-primary-foreground sm:text-5xl">
              Consulente Tecnico<br />di Parte a Roma
            </h1>
            <p className="reveal reveal-delay-2 mt-6 max-w-md text-base leading-relaxed text-primary-foreground/80">
              {SITE_DATA.description}
            </p>
            <div className="reveal reveal-delay-3 mt-8 flex flex-wrap gap-4">
              <a href={`tel:${SITE_DATA.phone}`} className="inline-flex items-center gap-2 rounded-lg bg-card px-6 py-3 text-sm font-semibold text-primary transition-colors hover:bg-card/90">
                <Phone size={16} />
                Contatta lo studio
              </a>
              <Link to="/servizi" className="inline-flex items-center gap-2 rounded-lg border border-primary-foreground/30 px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary-foreground/10">
                Scopri i servizi
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
          <div className="reveal reveal-delay-2 hidden md:block">
            <div className="image-card relative aspect-[4/3] overflow-hidden rounded-2xl">
              <img src={heroImage} alt="Studio professionale di consulenza tecnica a Roma" className="h-full w-full object-cover" loading="eager" />
              <div className="image-overlay" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
