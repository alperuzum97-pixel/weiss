import Link from 'next/link'
import { Leaf, Mail, Phone, MapPin } from 'lucide-react'
import { primaryNav, site } from '@/lib/site'

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-secondary/40">
      <div className="mx-auto max-w-6xl px-4 py-14 lg:px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-md bg-primary text-primary-foreground">
                <Leaf className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="font-serif text-lg font-semibold text-foreground">
                Weiss Immobilien Service
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Bundesweiter Rundum-Service für Grünflächen und Außenanlagen –
              professionelle Pflege, Instandhaltung und langfristiger Werterhalt.
            </p>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wide text-foreground">
              Leistungen
            </h2>
            <ul className="mt-4 space-y-2.5">
              {primaryNav.slice(1, 7).map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {site.locations.map((loc) => (
            <div key={loc.city}>
              <h2 className="text-sm font-semibold uppercase tracking-wide text-foreground">
                {loc.label}
              </h2>
              <address className="mt-4 flex gap-2 text-sm not-italic leading-relaxed text-muted-foreground">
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

        <div className="mt-10 flex flex-col gap-4 border-t border-border pt-8 sm:flex-row sm:items-center">
          <a
            href={`mailto:${site.email}`}
            className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
          >
            <Mail className="h-4 w-4 text-primary" aria-hidden="true" />
            {site.email}
          </a>
          <a
            href={`tel:${site.phoneHref}`}
            className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
          >
            <Phone className="h-4 w-4 text-primary" aria-hidden="true" />
            {site.phone}
          </a>
        </div>

        <div className="mt-8 flex flex-col gap-4 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Weiss Immobilien Service. Alle Rechte vorbehalten.</p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <Link href="/impressum" className="transition-colors hover:text-primary">
              Impressum
            </Link>
            <Link href="/datenschutz" className="transition-colors hover:text-primary">
              Datenschutz
            </Link>
            <Link href="/kontakt" className="transition-colors hover:text-primary">
              Kontakt
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
