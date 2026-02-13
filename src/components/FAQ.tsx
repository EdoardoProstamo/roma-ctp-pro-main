import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { SITE_DATA } from '@/config/siteData';

function FAQItem({ question, answer, delay }: { question: string; answer: string; delay: number }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`reveal reveal-delay-${Math.min(delay + 1, 4)} rounded-xl border border-border bg-card overflow-hidden`}>
      <button onClick={() => setOpen(!open)} className="flex w-full items-center justify-between p-5 text-left" aria-expanded={open}>
        <span className="text-sm font-medium text-foreground pr-4">{question}</span>
        <ChevronDown size={18} className={`text-muted-foreground shrink-0 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
      </button>
      <div className={`faq-content ${open ? 'open' : ''}`}>
        <div>
          <div className="px-5 pb-5">
            <p className="text-sm text-muted-foreground leading-relaxed">{answer}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function FAQ() {
  return (
    <section className="py-20 bg-muted">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <h2 className="reveal text-3xl font-bold text-foreground text-center">Domande Frequenti</h2>
        <div className="mt-12 space-y-3">
          {SITE_DATA.faq.map((item, i) => (
            <FAQItem key={i} question={item.question} answer={item.answer} delay={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
