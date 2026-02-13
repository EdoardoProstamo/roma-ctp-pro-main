import { Layout } from '@/components/Layout';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { SITE_DATA } from '@/config/siteData';
import { Scale, FileText, Heart, Users, BookOpen } from 'lucide-react';
import serviceCtp from '@/assets/service-ctp.jpg';
import serviceSupporto from '@/assets/service-supporto.jpg';
import servicePsicoterapia from '@/assets/service-psicoterapia.jpg';
import serviceSostegno from '@/assets/service-sostegno.jpg';
import serviceColloqui from '@/assets/service-colloqui.jpg';

const serviceImages: Record<string, string> = {
  'ctp': serviceCtp,
  'supporto-tecnico': serviceSupporto,
  'psicoterapia': servicePsicoterapia,
  'sostegno': serviceSostegno,
  'colloqui': serviceColloqui,
};

const iconMap: Record<string, React.ElementType> = { Scale, FileText, Heart, Users, BookOpen };

const Servizi = () => {
  const containerRef = useScrollReveal();

  return (
    <Layout>
      <div ref={containerRef}>
        <section className="pt-28 pb-16 bg-muted">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 text-center">
            <h1 className="reveal text-3xl font-bold text-foreground sm:text-4xl">I Nostri Servizi</h1>
            <p className="reveal reveal-delay-1 mt-4 text-muted-foreground max-w-2xl mx-auto">
              Scopri i servizi offerti dallo studio della Dott.ssa Rosaria Pace a Roma.
            </p>
          </div>
        </section>
        <section className="py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 space-y-20">
            {SITE_DATA.services.map((service, i) => {
              const Icon = iconMap[service.icon];
              const isReversed = i % 2 === 1;
              return (
                <div key={service.id} className={`reveal grid gap-8 items-center md:grid-cols-2`}>
                  <div className={isReversed ? 'md:order-2' : ''}>
                    <div className="flex items-center gap-3 mb-4">
                      {Icon && <Icon size={24} className="text-primary" />}
                      <h2 className="text-2xl font-semibold text-foreground">{service.title}</h2>
                    </div>
                    <p className="text-muted-foreground leading-relaxed">{service.longDescription}</p>
                  </div>
                  <div className={isReversed ? 'md:order-1' : ''}>
                    <div className="image-card relative overflow-hidden rounded-xl aspect-[4/3]">
                      <img src={serviceImages[service.id]} alt={service.title} className="w-full h-full object-cover" loading="lazy" />
                      <div className="image-overlay" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default Servizi;
