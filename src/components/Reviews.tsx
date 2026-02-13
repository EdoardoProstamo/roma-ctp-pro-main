import { Star, ExternalLink } from 'lucide-react';
import { SITE_DATA } from '@/config/siteData';

export function Reviews() {
  const { reviews } = SITE_DATA;
  return (
    <section className="py-20 bg-background">
      <div className="mx-auto max-w-2xl px-4 sm:px-6 text-center">
        <h2 className="reveal text-3xl font-bold text-foreground">Valutazioni</h2>
        <p className="reveal reveal-delay-1 mt-4 text-muted-foreground">{reviews.aboveText}</p>
        <div className="reveal reveal-delay-2 mt-6 flex justify-center gap-1">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={28} className={i < reviews.rating ? 'fill-star text-star' : 'text-border'} />
          ))}
        </div>
        <p className="reveal reveal-delay-3 mt-3 text-lg font-semibold text-foreground">{reviews.ratingText}</p>
        <p className="reveal reveal-delay-4 mt-3 text-sm text-muted-foreground">{reviews.belowText}</p>
        <div className="reveal mt-8">
          <a href={SITE_DATA.googleReviewsUrl} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-border px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-muted">
            <ExternalLink size={16} />
            Consulta le recensioni su Google
          </a>
        </div>
      </div>
    </section>
  );
}
