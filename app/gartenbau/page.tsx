import type { Metadata } from 'next'
import { ServicePage } from '@/components/service-page'

export const metadata: Metadata = {
  title: 'Gartenbau',
  description:
    'Gartenbau von der Planung bis zur Umsetzung: Wege, Terrassen, Zäune und Teiche professionell, präzise und langlebig angelegt.',
}

export default function GartenbauPage() {
  return (
    <ServicePage
      eyebrow="Gartenbau"
      title="Gartenbau, der Außenanlagen neu gestaltet"
      image="/images/gartenbau.png"
      imageAlt="Neu angelegte Terrasse mit Natursteinen, Zaun und Teich"
      topic="Gartenbau"
      lead={[
        'Von der Planung bis zur Umsetzung – alles aus einer Hand. Wege, Terrassen und Flächen legen wir professionell, präzise und langlebig an.',
        'Sauber und durchdacht umgesetzt: Einfach zurücklehnen, wir kümmern uns um den Rest.',
      ]}
      featuresHeading="Gestaltung und Neuanlage"
      features={[
        {
          title: 'Zaunbau',
          text: 'Planung und Montage von Zäunen und Sichtschutz für mehr Privatsphäre und Sicherheit.',
        },
        {
          title: 'Teichbau',
          text: 'Anlage von Teichen und Wasserelementen als natürlicher Blickfang im Garten.',
        },
        {
          title: 'Steine verlegen',
          text: 'Fachgerechtes Verlegen von Natur- und Pflastersteinen für Wege und Terrassen.',
        },
        {
          title: 'Terrassenbau',
          text: 'Anlage stabiler, langlebiger Terrassenflächen aus Stein oder Holz.',
        },
        {
          title: 'Wegebau',
          text: 'Anlage befestigter Wege und Zufahrten – funktional und ansprechend gestaltet.',
        },
        {
          title: 'Bepflanzung',
          text: 'Durchdachte Bepflanzung, die Ihren Außenbereich lebendig und pflegeleicht macht.',
        },
      ]}
      detailHeading="Ein Garten zum Wohlfühlen"
      detail={[
        'Ein Garten sollte mehr sein als nur eine Grünfläche – er sollte ein Ort zum Entspannen, Genießen und Wohlfühlen sein.',
        'Mit einer durchdachten Gartengestaltung entstehen Außenbereiche, die Ihren Wünschen entsprechen und langfristig Freude bereiten. Wir begleiten Sie von der ersten Idee bis zur fertigen Umsetzung.',
      ]}
      bullets={[
        'Individuelle Planung nach Ihren Vorstellungen',
        'Alles aus einer Hand – ein Ansprechpartner',
        'Hochwertige Materialien und saubere Ausführung',
        'Langlebige und pflegeleichte Lösungen',
      ]}
    />
  )
}
