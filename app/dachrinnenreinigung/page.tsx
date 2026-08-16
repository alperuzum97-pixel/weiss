import type { Metadata } from 'next'
import { ServicePage } from '@/components/service-page'

export const metadata: Metadata = {
  title: 'Dachrinnenreinigung',
  description:
    'Professionelle Dachrinnenreinigung: freie Dachrinnen schützen Fassade und Bausubstanz und erhalten den Wert Ihrer Immobilie.',
}

export default function DachrinnenreinigungPage() {
  return (
    <ServicePage
      eyebrow="Dachrinnenreinigung"
      title="Dachrinnen, die frei bleiben"
      image="/images/dachrinnenreinigung.png"
      imageAlt="Arbeiter reinigt eine verstopfte Dachrinne von Laub und Schmutz"
      topic="Dachrinnenreinigung"
      lead={[
        'Fassaden, die geschützt werden. Immobilien, die ihren Wert behalten.',
        'Eine funktionierende Dachrinne ist entscheidend für den Schutz Ihres Gebäudes – wir sorgen dafür, dass sie zuverlässig ableitet.',
      ]}
      featuresHeading="So gehen wir vor"
      features={[
        {
          title: 'Kontrolle',
          text: 'Prüfung von Dachrinnen und Fallrohren auf Ablagerungen, Verstopfungen und Schäden.',
        },
        {
          title: 'Reinigung',
          text: 'Gründliche Entfernung von Laub, Moos, Ästen, Schmutz und anderen Ablagerungen.',
        },
        {
          title: 'Fallrohrspülung',
          text: 'Durchspülen der Fallrohre, damit das Wasser ungehindert abfließen kann.',
        },
        {
          title: 'Funktionsprüfung',
          text: 'Abschließende Prüfung des Wasserablaufs für dauerhaft freie Dachrinnen.',
        },
        {
          title: 'Schadensfrüherkennung',
          text: 'Hinweis auf mögliche Schäden, damit größere Folgeschäden vermieden werden.',
        },
        {
          title: 'Wartungsintervalle',
          text: 'Auf Wunsch regelmäßige Reinigung im vereinbarten Intervall.',
        },
      ]}
      detailHeading="Warum regelmäßige Reinigung wichtig ist"
      detail={[
        'Durch Laub, Moos, Äste, Schmutz und andere Ablagerungen kann der Wasserablauf mit der Zeit beeinträchtigt werden.',
        'Verstopfte Dachrinnen führen häufig zu überlaufendem Wasser, feuchten Fassaden und möglichen Schäden an der Bausubstanz. Eine regelmäßige Reinigung schützt Ihr Gebäude nachhaltig.',
      ]}
      bullets={[
        'Schutz von Fassade und Bausubstanz',
        'Vermeidung teurer Folgeschäden',
        'Freier Wasserablauf zu jeder Jahreszeit',
        'Langfristiger Werterhalt der Immobilie',
      ]}
    />
  )
}
