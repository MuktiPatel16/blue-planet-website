import { z } from 'zod'
import { defineCollection, defineConfig, fields } from 'v0-cms/config'

export default defineConfig({
  collections: {
    products: defineCollection({
      label: 'Products',
      titleField: 'title',
      body: false,
      schema: z.object({
        title: z.string().min(1),
        category: z.enum(['Grains & Cereals', 'Fresh Fruits', 'Vegetables']),
        description: fields.textarea(),
        image: fields.image().optional(),
        origin: z.string().default('India'),
        specifications: z.array(z.string()).default([]),
        status: z.enum(['draft', 'published']).default('published'),
      }),
    }),
  },
})
