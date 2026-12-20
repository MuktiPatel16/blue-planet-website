import { z } from 'zod'

const phonePattern = /^[+\d][\d\s().-]{6,24}$/

export const enquiryModes = ['contact', 'quote'] as const
export type EnquiryMode = (typeof enquiryModes)[number]

const optionalString = (max: number, message?: string) =>
  z.string().trim().max(max, message).optional().default('')

export const enquiryBaseSchema = z.object({
  mode: z.enum(enquiryModes).default('contact'),
  name: z
    .string()
    .trim()
    .min(2, 'Please enter your full name.')
    .max(120, 'Name must be 120 characters or fewer.'),
  company: optionalString(160, 'Company name must be 160 characters or fewer.'),
  email: z
    .string()
    .trim()
    .min(1, 'Please enter your business email address.')
    .max(254, 'Email address is too long.')
    .email('Please enter a valid email address.'),
  phone: optionalString(30, 'Phone number must be 30 characters or fewer.'),
  country: optionalString(100, 'Country must be 100 characters or fewer.'),
  product: optionalString(160, 'Product name must be 160 characters or fewer.'),
  quantity: optionalString(120, 'Required quantity must be 120 characters or fewer.'),
  packaging: optionalString(200, 'Packaging details must be 200 characters or fewer.'),
  message: z
    .string()
    .trim()
    .min(8, 'Please enter at least 8 characters describing your enquiry.')
    .max(3000, 'Message must be 3,000 characters or fewer.'),
  website: z.string().max(200).optional().default(''),
  formLoadedAt: z.number().finite().optional(),
})

export const enquirySchema = enquiryBaseSchema.superRefine((data, ctx) => {
  if (data.phone && !phonePattern.test(data.phone)) {
    ctx.addIssue({
      code: 'custom',
      path: ['phone'],
      message: 'Please enter a valid phone number including country code.',
    })
  }

  if (data.mode === 'quote') {
    if (data.company.length < 2) {
      ctx.addIssue({
        code: 'custom',
        path: ['company'],
        message: 'Please enter your company name.',
      })
    }
    if (!data.phone) {
      ctx.addIssue({
        code: 'custom',
        path: ['phone'],
        message: 'Please enter your phone number.',
      })
    }
    if (data.country.length < 2) {
      ctx.addIssue({
        code: 'custom',
        path: ['country'],
        message: 'Please enter your destination country.',
      })
    }
    if (!data.product) {
      ctx.addIssue({
        code: 'custom',
        path: ['product'],
        message: 'Please select a product of interest.',
      })
    }
    if (!data.quantity) {
      ctx.addIssue({
        code: 'custom',
        path: ['quantity'],
        message: 'Please specify the required quantity.',
      })
    }
  }
})

export type EnquiryPayload = z.infer<typeof enquirySchema>
export type EnquiryFieldErrors = Partial<Record<keyof EnquiryPayload, string>>

export function collectFieldErrors(error: z.ZodError): EnquiryFieldErrors {
  const fieldErrors: EnquiryFieldErrors = {}
  for (const issue of error.issues) {
    const key = issue.path[0]
    if (typeof key === 'string' && !(key in fieldErrors)) {
      fieldErrors[key as keyof EnquiryPayload] = issue.message
    }
  }
  return fieldErrors
}

export function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
}

export function sanitizeHeaderValue(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim()
}
