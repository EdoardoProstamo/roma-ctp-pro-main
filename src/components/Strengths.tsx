import { Award, Shield, User, Briefcase } from 'lucide-react';
import { SITE_DATA } from '@/config/siteData';

const iconMap: Record<string, React.ElementType> = { Award, Shield, User, Briefcase };

export function Strengths() {
  return (
    <section className="py-20 bg-background">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="reveal text-3xl font-bold text-foreground text-center">Punti di Forza</h2>
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {SITE_DATA.strengths.map((s, i) => {
            const Icon = iconMap[s.icon];
            return (
              <div key={i} className={`reveal reveal-delay-${Math.min(i + 1, 4)} text-center`}>
                {Icon && (
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-accent">
                    <Icon size={24} className="text-accent-foreground" />
                  </div>
                )}
                <h3 className="mt-4 font-semibold text-foreground">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
