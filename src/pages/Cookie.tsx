import { Layout } from '@/components/Layout';
import { SITE_DATA } from '@/config/siteData';

const Cookie = () => {
  return (
    <Layout>
      <div className="pt-28 pb-16 bg-muted">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 text-center">
          <h1 className="text-3xl font-bold text-foreground sm:text-4xl">Cookie Policy</h1>
        </div>
      </div>
      <section className="py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 prose-sm">
          <div className="space-y-8 text-sm text-muted-foreground leading-relaxed">
            <div>
              <h2 className="text-lg font-semibold text-foreground mb-3">Cosa Sono i Cookie</h2>
              <p>I cookie sono piccoli file di testo che i siti web visitati dall'utente inviano al dispositivo (computer, tablet, smartphone) e che vengono memorizzati per essere ritrasmessi agli stessi siti alla visita successiva.</p>
            </div>
            <div>
              <h2 className="text-lg font-semibold text-foreground mb-3">Cookie Tecnici</h2>
              <p>Il presente sito utilizza esclusivamente cookie tecnici necessari al corretto funzionamento della navigazione. Questi cookie non richiedono il consenso preventivo dell'utente ai sensi dell'art. 122, comma 1, del Codice Privacy.</p>
            </div>
            <div>
              <h2 className="text-lg font-semibold text-foreground mb-3">Cookie di Terze Parti</h2>
              <p>Il sito potrebbe contenere collegamenti a siti esterni. Il Titolare non è responsabile dei cookie utilizzati da tali siti di terze parti. Si consiglia di consultare le rispettive informative sulla privacy e cookie policy.</p>
            </div>
            <div>
              <h2 className="text-lg font-semibold text-foreground mb-3">Gestione dei Cookie</h2>
              <p>L'utente può gestire le preferenze relative ai cookie direttamente all'interno del proprio browser. È possibile disabilitare i cookie attraverso le impostazioni del browser, tenendo presente che la disattivazione potrebbe compromettere alcune funzionalità del sito.</p>
            </div>
            <div>
              <h2 className="text-lg font-semibold text-foreground mb-3">Titolare del Trattamento</h2>
              <p>{SITE_DATA.name} – {SITE_DATA.subtitle}</p>
              <p>Sede: {SITE_DATA.address.full}</p>
              <p>Telefono: {SITE_DATA.phoneFormatted}</p>
              <p>P.IVA: {SITE_DATA.piva}</p>
            </div>
            <div>
              <h2 className="text-lg font-semibold text-foreground mb-3">Aggiornamenti</h2>
              <p>La presente Cookie Policy può essere soggetta a modifiche. Si consiglia di consultare periodicamente questa pagina per eventuali aggiornamenti.</p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Cookie;
