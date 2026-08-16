import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowRight,
  ShieldCheck,
  MapPinned,
  Sparkles,
  Clock,
} from 'lucide-react'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { InquirySection } from '@/components/inquiry-section'
import { services } from '@/lib/site'

const advantages = [
  {
    icon: MapPinned,
    title: 'Bundesweit im Einsatz',
    text: 'Von Düsseldorf bis Graz betreuen wir Ihre Objekte zuverlässig und flächendeckend.',
  },
  {
    icon: ShieldCheck,
    title: 'Werterhalt im Fokus',
    text: 'Regelmäßige Pflege und Instandhaltung sichern langfristig den Wert Ihrer Immobilie.',
  },
  {
    icon: Sparkles,
    title: 'Höchster Qualitätsanspruch',
    text: 'Moderne Technik und ein eingespieltes Team sorgen für ein sauberes, präzises Ergebnis.',
  },
  {
    icon: Clock,
    title: 'Zuverlässig & strukturiert',
    text: 'Planbare Abläufe und klare Ansprechpartner – Sie lehnen sich zurück, wir kümmern uns.',
  },
]

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0">
            <Image
              src="/images/hero.png"
              alt="Gepflegte Grünflächen und Außenanlagen einer modernen Immobilie"
              fill
              priority
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-foreground/85 via-foreground/60 to-foreground/25" />
          </div>

          <div className="relative mx-auto flex max-w-6xl flex-col justify-center px-4 py-24 lg:px-6 lg:py-36">
            <span className="w-fit rounded-full border border-background/30 bg-background/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-background backdrop-blur">
              Rundum-Service
            </span>
            <h1 className="mt-6 max-w-2xl text-balance font-serif text-4xl font-semibold leading-tight text-background sm:text-5xl lg:text-6xl">
              Ob Grünflächen oder Außenanlagen – wir sorgen für den Werterhalt.
            </h1>
            <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-background/85">
              Bundesweit sorgen wir für professionelle Pflege, Instandhaltung und
              langfristigen Werterhalt Ihrer Immobilie – zuverlässig, strukturiert
              und mit höchstem Qualitätsanspruch.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                href="/kontakt"
                className="inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
              >
                Jetzt Anfrage senden
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href="#leistungen"
                className="inline-flex items-center gap-2 rounded-md border border-background/40 bg-background/10 px-6 py-3 text-sm font-semibold text-background backdrop-blur transition-colors hover:bg-background/20"
              >
                Unsere Leistungen
              </a>
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="leistungen" className="py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 lg:px-6">
            <div className="max-w-2xl">
              <span className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">
                Leistungen
              </span>
              <h2 className="mt-3 text-balance font-serif text-3xl font-semibold text-foreground sm:text-4xl">
                Alles rund um Ihre Außenanlagen – aus einer Hand
              </h2>
              <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
                Von der regelmäßigen Grünpflege bis zur fachgerechten Reinigung:
                Wir übernehmen die Pflege, Gestaltung und Instandhaltung Ihrer
                Immobilie – zuverlässig und langfristig.
              </p>
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((service) => (
                <Link
                  key={service.slug}
                  href={service.href}
                  className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={service.image || '/placeholder.svg'}
                      alt={service.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-serif text-xl font-semibold text-foreground">
                      {service.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                      {service.short}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                      Mehr erfahren
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Advantages */}
        <section className="border-t border-border bg-secondary/40 py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 lg:px-6">
            <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center">
              <div>
                <span className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">
                  Partnerschaft
                </span>
                <h2 className="mt-3 text-balance font-serif text-3xl font-semibold text-foreground sm:text-4xl">
                  Ein Partner, auf den Sie sich verlassen können
                </h2>
                <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
                  Wir verstehen uns als langfristiger Partner für Eigentümer,
                  Hausverwaltungen und Gewerbe. Klare Absprachen, ein fester
                  Ansprechpartner und ein eingespieltes Team sorgen dafür, dass
                  Ihre Außenanlagen dauerhaft gepflegt, sicher und repräsentativ
                  bleiben.
                </p>
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {advantages.map((item) => (
                    <div
                      key={item.title}
                      className="rounded-xl border border-border bg-card p-5"
                    >
                      <span className="flex h-10 w-10 items-center justify-center rounded-md bg-primary/10 text-primary">
                        <item.icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <h3 className="mt-4 font-semibold text-foreground">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                        {item.text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border">
                <Image
                  src="/images/partnerschaft.png"
                  alt="Team von Weiss Immobilien Service im Gespräch mit einem Objektverwalter"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        <InquirySection />
      </main>
      <SiteFooter />
    </>
  )
}
