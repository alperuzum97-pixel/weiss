import { Mail, Phone } from 'lucide-react'
import { InquiryForm } from '@/components/inquiry-form'
import { site } from '@/lib/site'

export function InquirySection({ defaultTopic }: { defaultTopic?: string }) {
  return (
    <section id="anfrage" className="border-t border-border bg-secondary/40 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 lg:px-6">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <div>
            <span className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">
              Kontakt
            </span>
            <h2 className="mt-3 text-balance font-serif text-3xl font-semibold text-foreground sm:text-4xl">
              Jetzt unverbindlich anfragen
            </h2>
            <p className="mt-4 max-w-md text-pretty leading-relaxed text-muted-foreground">
              Wir freuen uns auf Ihre Anfrage. Beschreiben Sie kurz Ihr Anliegen –
              wir melden uns schnellstmöglich bei Ihnen zurück.
            </p>

            <div className="mt-8 flex flex-col gap-3">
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
          </div>

          <InquiryForm defaultTopic={defaultTopic} />
        </div>
      </div>
    </section>
  )
}
