import { Phone, MapPin, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SITE_DATA } from '@/config/siteData';
import ctaImage from '@/assets/cta.jpg';

export function ContactCTA() {
  return (
    <section className="py-20 bg-background">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="reveal grid gap-10 items-center md:grid-cols-2 rounded-2xl bg-card border border-border p-8 md:p-12 shadow-sm">
          <div>
            <h2 className="text-2xl font-bold text-foreground sm:text-3xl">Prenota un appuntamento</h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Per informazioni sui servizi offerti o per fissare un primo colloquio, contatti lo studio telefonicamente.
            </p>
            <div className="mt-6 space-y-3">
              <a href={`tel:${SITE_DATA.phone}`} className="flex items-center gap-3 text-primary font-medium hover:underline">
                <Phone size={18} /> {SITE_DATA.phoneFormatted}
              </a>
              <p className="flex items-center gap-3 text-sm text-muted-foreground">
                <MapPin size={18} className="text-primary shrink-0" /> {SITE_DATA.address.full}
              </p>
            </div>
            <div className="mt-8">
              <Link to="/contatti" className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90">
                Vai ai contatti <ArrowRight size={16} />
              </Link>
            </div>
          </div>
          <div className="image-card relative overflow-hidden rounded-xl aspect-[4/3]">
            <img src={ctaImage} alt="Studio di consulenza professionale" className="w-full h-full object-cover" loading="lazy" />
            <div className="image-overlay" />
          </div>
        </div>
      </div>
    </section>
  );
}
