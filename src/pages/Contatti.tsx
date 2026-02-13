import { Layout } from '@/components/Layout';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { SITE_DATA } from '@/config/siteData';
import { MapPin, Phone, Clock, ExternalLink } from 'lucide-react';
import infoImage from '@/assets/info.jpg';

const Contatti = () => {
  const containerRef = useScrollReveal();

  return (
    <Layout>
      <div ref={containerRef}>
        <section className="pt-28 pb-16 bg-muted">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 text-center">
            <h1 className="reveal text-3xl font-bold text-foreground sm:text-4xl">Contatti</h1>
            <p className="reveal reveal-delay-1 mt-4 text-muted-foreground max-w-2xl mx-auto">
              Per informazioni o per prenotare un appuntamento, contatti lo studio.
            </p>
          </div>
        </section>
        <section className="py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <div className="reveal grid gap-10 items-center md:grid-cols-2">
              <div className="rounded-2xl bg-card border border-border p-8 shadow-sm space-y-6">
                <div className="flex items-start gap-4">
                  <MapPin className="text-primary mt-1 shrink-0" size={20} />
                  <div>
                    <h3 className="font-semibold text-foreground">Indirizzo</h3>
                    <p className="text-muted-foreground mt-1">{SITE_DATA.address.full}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Phone className="text-primary mt-1 shrink-0" size={20} />
                  <div>
                    <h3 className="font-semibold text-foreground">Telefono</h3>
                    <a href={`tel:${SITE_DATA.phone}`} className="text-primary hover:underline mt-1 block">
                      {SITE_DATA.phoneFormatted}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Clock className="text-primary mt-1 shrink-0" size={20} />
                  <div>
                    <h3 className="font-semibold text-foreground">Orari</h3>
                    <p className="text-muted-foreground mt-1">{SITE_DATA.hours}</p>
                  </div>
                </div>
                <div className="pt-4 border-t border-border">
                  <a href={SITE_DATA.googleMapsUrl} target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90">
                    <ExternalLink size={16} /> Apri su Google Maps
                  </a>
                </div>
              </div>
              <div className="image-card relative overflow-hidden rounded-xl aspect-[4/3]">
                <img src={infoImage} alt="Studio professionale a Roma" className="w-full h-full object-cover" loading="lazy" />
                <div className="image-overlay" />
              </div>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default Contatti;
