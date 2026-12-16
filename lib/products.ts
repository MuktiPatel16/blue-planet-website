import { cms } from '@/lib/cms'

export type ProductEntry = Awaited<ReturnType<typeof cms.getEntries<'products'>>>[number]

export async function getPublishedProducts() {
  const entries = await cms.getEntries('products')
  return entries.filter((entry) => entry.data.status === 'published')
}
