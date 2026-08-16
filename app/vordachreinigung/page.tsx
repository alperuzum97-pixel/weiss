import type { Metadata } from 'next'
import { ServicePage } from '@/components/service-page'

export const metadata: Metadata = {
  title: 'Vordachreinigung',
  description:
    'Fachgerechte, materialschonende Vordachreinigung und Wartung: Verschmutzungen entfernen, Schäden frühzeitig erkennen und die Optik dauerhaft erhalten.',
}

export default function VordachreinigungPage() {
  return (
    <ServicePage
      eyebrow="Vordachreinigung"
      title="Ein sauberes Vordach, das seinen Wert behält"
      image="/images/vordachreinigung.png"
      imageAlt="Arbeiter reinigt ein Glasvordach mit Bürste und Abzieher"
      topic="Vordachreinigung"
      lead={[
        'Wir führen Vordachreinigungen und Wartungsarbeiten sorgfältig, fachgerecht und materialschonend durch.',
        'Dabei prüfen wir den Zustand des Vordachs, entfernen Verschmutzungen und erkennen mögliche Schäden frühzeitig – für mehr Sicherheit, Werterhalt und eine dauerhaft gepflegte Optik.',
      ]}
      featuresHeading="Unsere Vorgehensweise"
      features={[
        {
          title: 'Zustandsprüfung',
          text: 'Wir prüfen das Vordach auf Verschmutzungen, Beläge und mögliche Beschädigungen.',
        },
        {
          title: 'Schonende Reinigung',
          text: 'Materialschonende Entfernung von Staub, Laub, Pollen, Vogelkot und Grünbelägen.',
        },
        {
          title: 'Algen- & Moosentfernung',
          text: 'Gezielte Entfernung von Algen und Moos, die sich durch Feuchtigkeit bilden.',
        },
        {
          title: 'Wartung',
          text: 'Kontrolle von Befestigungen und Ablauf für einen sicheren, dauerhaften Zustand.',
        },
        {
          title: 'Schadenserkennung',
          text: 'Frühzeitiges Erkennen von Schäden, bevor größere Reparaturen nötig werden.',
        },
        {
          title: 'Regelmäßige Pflege',
          text: 'Auf Wunsch wiederkehrende Reinigung im vereinbarten Intervall.',
        },
      ]}
      detailHeading="Hartnäckiger Schmutz muss nicht bleiben"
      detail={[
        'Über die Jahre sammeln sich auf Vordächern zahlreiche Verschmutzungen: Staub, Laub, Pollen, Vogelkot, Regenrückstände und Grünbeläge.',
        'Besonders Feuchtigkeit sorgt dafür, dass sich Algen und Moos bilden können. Mit einer fachgerechten Reinigung bringen wir Ihr Vordach zurück in einen gepflegten und sicheren Zustand.',
      ]}
      bullets={[
        'Materialschonende Reinigungsverfahren',
        'Mehr Sicherheit durch regelmäßige Kontrolle',
        'Erhalt der Optik und des Werts',
        'Frühzeitige Erkennung von Schäden',
      ]}
    />
  )
}
