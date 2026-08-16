import type { Metadata } from 'next'
import { ServicePage } from '@/components/service-page'

export const metadata: Metadata = {
  title: 'Grünpflege',
  description:
    'Professionelle Grünpflege: gepflegte Grünflächen, saubere Wege und langfristiger Werterhalt Ihrer Außenanlagen – bundesweit und zuverlässig.',
}

export default function GruenpflegePage() {
  return (
    <ServicePage
      eyebrow="Grünpflege"
      title="Gepflegte Grünflächen, die dauerhaft überzeugen"
      image="/images/gruenpflege.png"
      imageAlt="Gärtner beim Mähen einer gepflegten Rasenfläche"
      topic="Grünpflege"
      lead={[
        'Mit moderner Technik und einem eingespielten Team sorgen wir bundesweit für gepflegte Grünflächen, saubere Wege und den langfristigen Werterhalt Ihrer Außenanlagen.',
        'Zuverlässig, strukturiert und mit höchstem Qualitätsanspruch – Sie lehnen sich zurück, wir kümmern uns um den Rest.',
      ]}
      featuresHeading="Unsere Leistungen in der Grünpflege"
      features={[
        {
          title: 'Rasenpflege',
          text: 'Regelmäßiges Mähen, Vertikutieren und Nachsäen für eine dichte, gesunde Rasenfläche.',
        },
        {
          title: 'Hecken- & Strauchschnitt',
          text: 'Fachgerechter Form- und Pflegeschnitt für gepflegte Hecken, Sträucher und Gehölze.',
        },
        {
          title: 'Beetpflege',
          text: 'Pflanzung, Unkrautentfernung und Pflege von Beeten und Bepflanzungen.',
        },
        {
          title: 'Baumpflege',
          text: 'Kontrolle, Schnitt und Pflege von Bäumen zur Erhaltung von Gesundheit und Sicherheit.',
        },
        {
          title: 'Bewässerung',
          text: 'Bedarfsgerechte Bewässerung und Pflege für vitale Grünflächen auch in Trockenphasen.',
        },
        {
          title: 'Saisonpflege',
          text: 'Frühjahrs- und Herbstpflege inklusive Laubentfernung und Winterschnitt.',
        },
      ]}
      detailHeading="Werterhalt beginnt bei der Pflege"
      detail={[
        'Gepflegte Außenanlagen sind die Visitenkarte jeder Immobilie. Regelmäßige Grünpflege sorgt nicht nur für einen gepflegten Gesamteindruck, sondern erhält auch langfristig den Wert Ihres Objekts.',
        'Wir stimmen die Pflegeintervalle individuell auf Ihre Fläche ab und dokumentieren die durchgeführten Arbeiten – transparent und nachvollziehbar.',
      ]}
      bullets={[
        'Feste Ansprechpartner und planbare Pflegeintervalle',
        'Moderne, leise und emissionsarme Technik',
        'Fachgerechte Entsorgung des Grünschnitts',
        'Ideal für Hausverwaltungen, Gewerbe und Eigentümer',
      ]}
    />
  )
}
