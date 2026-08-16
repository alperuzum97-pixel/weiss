import type { Metadata } from 'next'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Datenschutz',
  description: 'Datenschutzerklärung der Weiss Immobilien Service.',
}

export default function DatenschutzPage() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-4 py-16 lg:px-6 lg:py-20">
        <h1 className="font-serif text-4xl font-semibold text-foreground">
          Datenschutzerklärung
        </h1>

        <div className="mt-10 space-y-8 text-sm leading-relaxed text-muted-foreground">
          <section>
            <h2 className="text-base font-semibold text-foreground">
              1. Datenschutz auf einen Blick
            </h2>
            <p className="mt-3">
              Wir nehmen den Schutz Ihrer personenbezogenen Daten sehr ernst und
              behandeln Ihre Daten vertraulich sowie entsprechend der gesetzlichen
              Datenschutzvorschriften (DSGVO) und dieser Datenschutzerklärung.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-foreground">
              2. Verantwortliche Stelle
            </h2>
            <p className="mt-3">
              Weiss Immobilien Service
              <br />
              Fährstraße 217, 40221 Düsseldorf
              <br />
              E-Mail:{' '}
              <a href={`mailto:${site.email}`} className="text-primary hover:underline">
                {site.email}
              </a>
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-foreground">
              3. Erhebung von Daten über das Kontaktformular
            </h2>
            <p className="mt-3">
              Wenn Sie uns über das Anfrageformular kontaktieren, werden die von
              Ihnen gemachten Angaben zum Zweck der Bearbeitung der Anfrage
              verarbeitet. Diese Daten geben wir nicht ohne Ihre Einwilligung
              weiter. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b und f DSGVO.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-foreground">4. Ihre Rechte</h2>
            <p className="mt-3">
              Sie haben jederzeit das Recht auf Auskunft, Berichtigung, Löschung
              oder Einschränkung der Verarbeitung Ihrer gespeicherten Daten sowie
              ein Widerspruchsrecht und das Recht auf Datenübertragbarkeit. Zudem
              steht Ihnen ein Beschwerderecht bei einer Aufsichtsbehörde zu.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-foreground">5. Hosting</h2>
            <p className="mt-3">
              Diese Website wird bei einem externen Dienstleister gehostet.
              Personenbezogene Daten, die auf dieser Website erfasst werden, werden
              auf den Servern des Hosters gespeichert und ausschließlich zum Zweck
              des sicheren und effizienten Betriebs der Website verarbeitet.
            </p>
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
