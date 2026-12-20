import type { MetadataRoute } from 'next'
import { company } from '@/lib/company'
import { getPublishedProducts } from '@/lib/products'

const staticRoutes = [
  { path: '', changeFrequency: 'weekly' as const, priority: 1 },
  { path: '/about', changeFrequency: 'monthly' as const, priority: 0.8 },
  { path: '/products', changeFrequency: 'weekly' as const, priority: 0.9 },
  { path: '/global-presence', changeFrequency: 'monthly' as const, priority: 0.7 },
  { path: '/infrastructure', changeFrequency: 'monthly' as const, priority: 0.7 },
  { path: '/gallery', changeFrequency: 'monthly' as const, priority: 0.6 },
  { path: '/contact', changeFrequency: 'monthly' as const, priority: 0.8 },
  { path: '/request-quote', changeFrequency: 'monthly' as const, priority: 0.9 },
]

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = await getPublishedProducts()
  const now = new Date()

  return [
    ...staticRoutes.map(({ path, changeFrequency, priority }) => ({
      url: `${company.domain}${path}`,
      lastModified: now,
      changeFrequency,
      priority,
    })),
    ...products.map((product) => ({
      url: `${company.domain}/products/${product.slug}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    })),
  ]
}
