import type { Metadata } from 'next'
import { Mail, Phone, MapPin } from 'lucide-react'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { InquiryForm } from '@/components/inquiry-form'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Kontakt',
  description:
    'Kontaktieren Sie Weiss Immobilien Service – Standorte in Düsseldorf und Graz. Jetzt unverbindlich anfragen.',
}

export default function KontaktPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="border-b border-border bg-secondary/40 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 lg:px-6">
            <span className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">
              Kontakt
            </span>
            <h1 className="mt-3 max-w-2xl text-balance font-serif text-4xl font-semibold text-foreground sm:text-5xl">
              Jetzt unverbindlich anfragen
            </h1>
            <p className="mt-4 max-w-xl text-pretty leading-relaxed text-muted-foreground">
              Wir freuen uns auf Ihre Anfrage. Beschreiben Sie kurz Ihr Anliegen –
              wir melden uns schnellstmöglich bei Ihnen zurück.
            </p>
          </div>
        </section>

        <section className="py-16 sm:py-20">
          <div className="mx-auto grid max-w-6xl gap-12 px-4 lg:grid-cols-[0.85fr_1.15fr] lg:px-6">
            <div className="flex flex-col gap-8">
              <div className="flex flex-col gap-3">
                <a
                  href={`mailto:${site.email}`}
                  className="inline-flex items-center gap-3 rounded-lg border border-border bg-card px-4 py-3 text-sm font-medium text-foreground transition-colors hover:border-primary"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-md bg-primary/10 text-primary">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  {site.email}
                </a>
                <a
                  href={`tel:${site.phoneHref}`}
                  className="inline-flex items-center gap-3 rounded-lg border border-border bg-card px-4 py-3 text-sm font-medium text-foreground transition-colors hover:border-primary"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-md bg-primary/10 text-primary">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </span>
                  {site.phone}
                </a>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
                {site.locations.map((loc) => (
                  <div
                    key={loc.city}
                    className="rounded-xl border border-border bg-card p-5"
                  >
                    <span className="text-xs font-semibold uppercase tracking-wide text-primary">
                      {loc.label}
                    </span>
                    <address className="mt-3 flex gap-2 text-sm not-italic leading-relaxed text-muted-foreground">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                      <span>
                        {loc.company}
                        <br />
                        {loc.street}
                        <br />
                        {loc.city}
                      </span>
                    </address>
                  </div>
                ))}
              </div>
            </div>

            <InquiryForm />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
