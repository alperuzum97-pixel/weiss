import type { Metadata } from 'next'
import { ServicePage } from '@/components/service-page'

export const metadata: Metadata = {
  title: 'Spielplatzprüfer',
  description:
    'Normgerechte Spielplatzprüfung nach DIN EN 1176: visuelle Routineinspektion, operative Inspektion und jährliche Hauptinspektion inklusive Dokumentation.',
}

export default function SpielplatzprueferPage() {
  return (
    <ServicePage
      eyebrow="Spielplatzprüfer"
      title="Sichere Spielplätze durch fachgerechte Prüfung"
      image="/images/spielplatzpruefer.png"
      imageAlt="Sachkundiger Prüfer bei der Inspektion eines Spielplatzes"
      topic="Spielplatzprüfer"
      lead={[
        'Regelmäßige Inspektionen sorgen für einen sicheren und normgerechten Betrieb von Spielplätzen.',
        'Wir prüfen sorgfältig, dokumentiert und nach den geltenden Vorschriften – für die Sicherheit von Kindern und die Rechtssicherheit der Betreiber.',
      ]}
      featuresHeading="Unsere Prüfleistungen"
      features={[
        {
          title: 'Visuelle Routineinspektion',
          text: 'Erkennung offensichtlicher Gefahren durch Vandalismus, Verschmutzungen und Beschädigungen – als kurzfristige Sicherheitskontrolle.',
        },
        {
          title: 'Operative Inspektion',
          text: 'Detaillierte Funktions- und Zustandsprüfung: Verschleiß, Stabilität, Befestigungen sowie bewegliche Teile und Fallschutzbereiche.',
        },
        {
          title: 'Jährliche Hauptinspektion',
          text: 'Umfassende Prüfung der gesamten Anlage nach den geltenden Normen (z. B. DIN EN 1176) mit ausführlicher Dokumentation.',
        },
      ]}
      detailHeading="Prüfung nach geltenden Normen"
      detail={[
        'Als Betreiber eines Spielplatzes tragen Sie die Verantwortung für die Sicherheit der Anlage. Regelmäßige Inspektionen sind daher nicht nur sinnvoll, sondern vorgeschrieben.',
        'Wir übernehmen die fachgerechte Prüfung, dokumentieren den Zustand nachvollziehbar und geben konkrete Handlungsempfehlungen zur Instandhaltung.',
      ]}
      bullets={[
        'Prüfung gemäß DIN EN 1176',
        'Ausführliche Dokumentation aller Ergebnisse',
        'Konkrete Handlungsempfehlungen',
        'Beurteilung der allgemeinen Betriebssicherheit',
      ]}
    />
  )
}
