export const site = {
  name: 'Weiss Immobilien Service',
  domain: 'weiss-immobilien-service.de',
  email: 'info@weiss-service.eu',
  phone: '+49 163 2465741',
  phoneHref: '+491632465741',
  locations: [
    {
      label: 'Standort Deutschland',
      company: 'Weiss Immobilien Service',
      street: 'Fährstraße 217',
      city: '40221 Düsseldorf',
    },
    {
      label: 'Standort Österreich',
      company: 'Weiss Immobilien Service',
      street: 'Kerngassee 12',
      city: '8020 Graz',
    },
  ],
}

export type NavItem = {
  label: string
  href: string
}

export const primaryNav: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Grünpflege', href: '/gruenpflege' },
  { label: 'Gartenbau', href: '/gartenbau' },
  { label: 'Graupflege', href: '/graupflege' },
  { label: 'Spielplatzprüfer', href: '/spielplatzpruefer' },
  { label: 'Dachrinnenreinigung', href: '/dachrinnenreinigung' },
  { label: 'Vordachreinigung', href: '/vordachreinigung' },
  { label: 'Kontakt', href: '/kontakt' },
]

export type Service = {
  slug: string
  title: string
  short: string
  href: string
  image: string
}

export const services: Service[] = [
  {
    slug: 'gruenpflege',
    title: 'Grünpflege',
    short:
      'Gepflegte Grünflächen, saubere Wege und langfristiger Werterhalt Ihrer Außenanlagen.',
    href: '/gruenpflege',
    image: '/images/gruenpflege.png',
  },
  {
    slug: 'gartenbau',
    title: 'Gartenbau',
    short:
      'Von der Planung bis zur Umsetzung – Wege, Terrassen und Flächen professionell angelegt.',
    href: '/gartenbau',
    image: '/images/gartenbau.png',
  },
  {
    slug: 'graupflege',
    title: 'Graupflege',
    short:
      'Saubere Wege, Höfe und befestigte Flächen – ordentlich, sicher und repräsentativ.',
    href: '/graupflege',
    image: '/images/graupflege.png',
  },
  {
    slug: 'spielplatzpruefer',
    title: 'Spielplatzprüfer',
    short:
      'Normgerechte Inspektion und Dokumentation für den sicheren Betrieb von Spielplätzen.',
    href: '/spielplatzpruefer',
    image: '/images/spielplatzpruefer.png',
  },
  {
    slug: 'dachrinnenreinigung',
    title: 'Dachrinnenreinigung',
    short:
      'Freie Dachrinnen schützen Fassade und Bausubstanz und erhalten den Wert Ihrer Immobilie.',
    href: '/dachrinnenreinigung',
    image: '/images/dachrinnenreinigung.png',
  },
  {
    slug: 'vordachreinigung',
    title: 'Vordachreinigung',
    short:
      'Fachgerechte, materialschonende Reinigung und Wartung Ihres Vordachs.',
    href: '/vordachreinigung',
    image: '/images/vordachreinigung.png',
  },
]
