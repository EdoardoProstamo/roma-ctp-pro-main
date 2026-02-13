import { Link } from 'react-router-dom';
import { SITE_DATA } from '@/config/siteData';
import { Scale, FileText, Heart, Users, BookOpen, ArrowRight } from 'lucide-react';

const iconMap: Record<string, React.ElementType> = { Scale, FileText, Heart, Users, BookOpen };

export function ServicesGrid() {
  return (
    <section className="py-20 bg-muted">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-center">
          <h2 className="reveal text-3xl font-bold text-foreground">Servizi</h2>
          <p className="reveal reveal-delay-1 mt-3 text-muted-foreground max-w-xl mx-auto">
            Consulenza tecnica qualificata e percorsi di psicoterapia personalizzati.
          </p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SITE_DATA.services.map((service, i) => {
            const Icon = iconMap[service.icon];
            return (
              <div key={service.id} className={`reveal reveal-delay-${Math.min(i + 1, 4)} group rounded-xl border border-border bg-card p-6 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md`}>
                {Icon && <Icon size={28} className="text-primary" />}
                <h3 className="mt-4 text-lg font-semibold text-foreground">{service.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{service.shortDescription}</p>
              </div>
            );
          })}
        </div>
        <div className="reveal mt-10 text-center">
          <Link to="/servizi" className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline">
            Scopri tutti i servizi <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
