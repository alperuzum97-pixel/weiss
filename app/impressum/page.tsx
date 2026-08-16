import type { Metadata } from 'next'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Impressum',
  description: 'Impressum und Anbieterkennzeichnung der Weiss Immobilien Service.',
}

export default function ImpressumPage() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-4 py-16 lg:px-6 lg:py-20">
        <h1 className="font-serif text-4xl font-semibold text-foreground">Impressum</h1>

        <div className="mt-10 space-y-8 text-sm leading-relaxed text-muted-foreground">
          <section>
            <h2 className="text-base font-semibold text-foreground">Angaben gemäß § 5 TMG</h2>
            <p className="mt-3">
              Weiss Immobilien Service
              <br />
              Fährstraße 217
              <br />
              40221 Düsseldorf
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-foreground">Weiterer Standort</h2>
            <p className="mt-3">
              Weiss Immobilien Service
              <br />
              Kerngassee 12
              <br />
              8020 Graz, Österreich
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-foreground">Kontakt</h2>
            <p className="mt-3">
              Telefon:{' '}
              <a href={`tel:${site.phoneHref}`} className="text-primary hover:underline">
                {site.phone}
              </a>
              <br />
              E-Mail:{' '}
              <a href={`mailto:${site.email}`} className="text-primary hover:underline">
                {site.email}
              </a>
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-foreground">
              Verantwortlich für den Inhalt
            </h2>
            <p className="mt-3">
              Weiss Immobilien Service, Fährstraße 217, 40221 Düsseldorf
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-foreground">Haftungsausschluss</h2>
            <p className="mt-3">
              Die Inhalte dieser Seiten wurden mit größter Sorgfalt erstellt. Für
              die Richtigkeit, Vollständigkeit und Aktualität der Inhalte können
              wir jedoch keine Gewähr übernehmen. Für Inhalte externer Links sind
              ausschließlich deren Betreiber verantwortlich.
            </p>
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
