import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Check } from 'lucide-react'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { InquirySection } from '@/components/inquiry-section'

export type Feature = {
  title: string
  text: string
}

export type ServicePageProps = {
  eyebrow: string
  title: string
  image: string
  imageAlt: string
  lead: string[]
  featuresHeading: string
  features: Feature[]
  detailHeading: string
  detail: string[]
  bullets?: string[]
  topic: string
}

export function ServicePage({
  eyebrow,
  title,
  image,
  imageAlt,
  lead,
  featuresHeading,
  features,
  detailHeading,
  detail,
  bullets,
  topic,
}: ServicePageProps) {
  return (
    <>
      <SiteHeader />
      <main>
        {/* Hero */}
        <section className="border-b border-border">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 lg:grid-cols-2 lg:gap-14 lg:px-6 lg:py-20">
            <div>
              <span className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">
                {eyebrow}
              </span>
              <h1 className="mt-3 text-balance font-serif text-4xl font-semibold leading-tight text-foreground sm:text-5xl">
                {title}
              </h1>
              <div className="mt-5 space-y-3">
                {lead.map((p, i) => (
                  <p key={i} className="text-pretty leading-relaxed text-muted-foreground">
                    {p}
                  </p>
                ))}
              </div>
              <Link
                href="/kontakt"
                className="mt-8 inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
              >
                Jetzt Anfrage senden
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border">
              <Image src={image} alt={imageAlt} fill priority className="object-cover" />
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 lg:px-6">
            <h2 className="max-w-2xl text-balance font-serif text-3xl font-semibold text-foreground sm:text-4xl">
              {featuresHeading}
            </h2>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {features.map((f) => (
                <div
                  key={f.title}
                  className="rounded-xl border border-border bg-card p-6"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-md bg-primary/10 text-primary">
                    <Check className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-serif text-lg font-semibold text-foreground">
                    {f.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {f.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Detail */}
        <section className="border-t border-border bg-secondary/40 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 lg:px-6">
            <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-14">
              <div>
                <h2 className="text-balance font-serif text-3xl font-semibold text-foreground sm:text-4xl">
                  {detailHeading}
                </h2>
                <div className="mt-5 space-y-3">
                  {detail.map((p, i) => (
                    <p key={i} className="text-pretty leading-relaxed text-muted-foreground">
                      {p}
                    </p>
                  ))}
                </div>
              </div>
              {bullets && bullets.length > 0 && (
                <ul className="flex flex-col gap-3 rounded-xl border border-border bg-card p-6">
                  {bullets.map((b) => (
                    <li key={b} className="flex gap-3 text-sm leading-relaxed text-foreground">
                      <Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </section>

        <InquirySection defaultTopic={topic} />
      </main>
      <SiteFooter />
    </>
  )
}
