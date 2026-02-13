import studioImage from '@/assets/studio.jpg';

export function ProfileSection() {
  return (
    <section className="py-20 bg-muted">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="reveal grid gap-10 items-center md:grid-cols-2">
          <div className="image-card relative overflow-hidden rounded-xl aspect-[4/3]">
            <img src={studioImage} alt="Studio professionale della Dott.ssa Rosaria Pace a Roma" className="w-full h-full object-cover" loading="lazy" />
            <div className="image-overlay" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-foreground sm:text-3xl">Lo Studio</h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Lo studio della Dott.ssa Rosaria Pace si trova a Roma, in Via Ettore Giovenale 74, in un ambiente accogliente e riservato, progettato per garantire la massima privacy durante ogni incontro professionale.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              L'attività comprende la consulenza tecnica di parte (CTP) in ambito psicologico e percorsi di psicoterapia, con un approccio attento e personalizzato alle esigenze di ciascun assistito.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
