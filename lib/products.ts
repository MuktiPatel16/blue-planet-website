import { cms } from '@/lib/cms'

export type ProductEntry = Awaited<ReturnType<typeof cms.getEntries<'products'>>>[number]

export async function getPublishedProducts(): Promise<ProductEntry[]> {
  const entries = await cms.getEntries('products')
  return entries.filter((entry) => entry.data.status === 'published')
}

export async function getPublishedProductBySlug(slug: string): Promise<ProductEntry | null> {
  const entry = await cms.getEntry('products', slug)
  if (!entry || entry.data.status !== 'published') return null
  return entry
}
