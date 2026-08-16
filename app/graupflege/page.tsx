import type { Metadata } from 'next'
import { ServicePage } from '@/components/service-page'

export const metadata: Metadata = {
  title: 'Graupflege',
  description:
    'Graupflege für saubere Wege, Höfe und befestigte Flächen: Laubaufnahme, Kehrdienst, Mülltonnendienst und Hochdruckreinigung.',
}

export default function GraupflegePage() {
  return (
    <ServicePage
      eyebrow="Graupflege"
      title="Saubere Wege, Höfe und befestigte Flächen"
      image="/images/graupflege.png"
      imageAlt="Reinigung eines gepflasterten Hofes mit Hochdruckreiniger"
      topic="Graupflege"
      lead={[
        'Unkraut, Schmutz und Ablagerungen verschwinden – alles wirkt ordentlich, sicher und gepflegt.',
        'Einfach zurücklehnen: Wir übernehmen die regelmäßige Pflege Ihrer befestigten Flächen.',
      ]}
      featuresHeading="Leistungen in der Graupflege"
      features={[
        {
          title: 'Laubaufnahme & Kehrdienst',
          text: 'Regelmäßiges Kehren und Entfernen von Laub für saubere, sichere Wege und Höfe.',
        },
        {
          title: 'Mülltonnendienst',
          text: 'Zuverlässiges Bereitstellen und Zurückstellen der Mülltonnen zu den Abfuhrterminen.',
        },
        {
          title: 'Hochdruckreinigung',
          text: 'Gründliche Reinigung von Pflaster, Wegen und Flächen mit Hochdrucktechnik.',
        },
        {
          title: 'Unkrautentfernung',
          text: 'Entfernung von Unkraut in Fugen und auf befestigten Flächen – gründlich und nachhaltig.',
        },
        {
          title: 'Flächenreinigung',
          text: 'Reinigung von Parkplätzen, Zufahrten und Eingangsbereichen.',
        },
        {
          title: 'Winterdienst',
          text: 'Räum- und Streudienst für sichere, begehbare Flächen in der kalten Jahreszeit.',
        },
      ]}
      detailHeading="Sicherheit und Sauberkeit für Ihre Flächen"
      detail={[
        'Verschmutzte Wege, Parkplätze und Hofflächen wirken ungepflegt und können schnell zur Stolperfalle werden.',
        'Mit einer regelmäßigen Graupflege bleiben befestigte Flächen sauber, sicher und repräsentativ – für Besucher, Kunden und Bewohner gleichermaßen.',
      ]}
      bullets={[
        'Regelmäßige Reinigungsintervalle nach Bedarf',
        'Mehr Sicherheit durch saubere, rutschfreie Flächen',
        'Repräsentativer Eindruck für Ihr Objekt',
        'Fachgerechte Entsorgung von Schmutz und Laub',
      ]}
    />
  )
}
