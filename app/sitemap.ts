import type { MetadataRoute } from 'next'

const baseUrl = 'https://www.weiss-immobilien-service.de'

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    '',
    '/gruenpflege',
    '/gartenbau',
    '/graupflege',
    '/spielplatzpruefer',
    '/dachrinnenreinigung',
    '/vordachreinigung',
    '/kontakt',
    '/impressum',
    '/datenschutz',
  ]

  const lastModified = new Date()

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified,
    changeFrequency: route === '' ? 'weekly' : 'monthly',
    priority: route === '' ? 1 : 0.7,
  }))
}
