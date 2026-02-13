import { Layout } from '@/components/Layout';
import { SITE_DATA } from '@/config/siteData';

const Privacy = () => {
  return (
    <Layout>
      <div className="pt-28 pb-16 bg-muted">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 text-center">
          <h1 className="text-3xl font-bold text-foreground sm:text-4xl">Privacy Policy</h1>
        </div>
      </div>
      <section className="py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 prose-sm">
          <div className="space-y-8 text-sm text-muted-foreground leading-relaxed">
            <div>
              <h2 className="text-lg font-semibold text-foreground mb-3">Titolare del Trattamento</h2>
              <p>{SITE_DATA.name} – {SITE_DATA.subtitle}</p>
              <p>Sede: {SITE_DATA.address.full}</p>
              <p>Telefono: {SITE_DATA.phoneFormatted}</p>
              <p>P.IVA: {SITE_DATA.piva}</p>
            </div>
            <div>
              <h2 className="text-lg font-semibold text-foreground mb-3">Tipologia di Dati Raccolti</h2>
              <p>Il presente sito web non raccoglie dati personali degli utenti in modo diretto. Non sono presenti moduli di contatto, form di registrazione o sistemi di raccolta automatizzata di informazioni personali.</p>
              <p className="mt-2">I dati di navigazione (indirizzo IP, orario di accesso, pagine visitate) possono essere raccolti in forma anonima e aggregata per finalità statistiche, nel rispetto della normativa vigente.</p>
            </div>
            <div>
              <h2 className="text-lg font-semibold text-foreground mb-3">Finalità del Trattamento</h2>
              <p>Gli eventuali dati raccolti sono utilizzati esclusivamente per garantire il corretto funzionamento del sito web e per finalità statistiche anonime. Non vengono effettuate attività di profilazione.</p>
            </div>
            <div>
              <h2 className="text-lg font-semibold text-foreground mb-3">Base Giuridica del Trattamento</h2>
              <p>Il trattamento dei dati si basa sul legittimo interesse del Titolare a garantire la sicurezza e il funzionamento del sito, nonché sull'eventuale consenso dell'utente per i cookie non tecnici.</p>
            </div>
            <div>
              <h2 className="text-lg font-semibold text-foreground mb-3">Conservazione dei Dati</h2>
              <p>I dati di navigazione vengono conservati per il tempo strettamente necessario alle finalità sopra indicate e successivamente cancellati.</p>
            </div>
            <div>
              <h2 className="text-lg font-semibold text-foreground mb-3">Diritti dell'Interessato</h2>
              <p>Ai sensi del Regolamento (UE) 2016/679 (GDPR), l'utente ha il diritto di accedere ai propri dati, richiederne la rettifica o la cancellazione, limitare il trattamento e opporsi allo stesso. Per esercitare tali diritti è possibile contattare il Titolare ai recapiti indicati.</p>
            </div>
            <div>
              <h2 className="text-lg font-semibold text-foreground mb-3">Modifiche alla Privacy Policy</h2>
              <p>Il Titolare si riserva il diritto di modificare la presente informativa in qualsiasi momento. Eventuali aggiornamenti saranno pubblicati su questa pagina.</p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Privacy;
