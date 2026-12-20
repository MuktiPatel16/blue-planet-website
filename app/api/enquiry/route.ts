import { randomBytes } from 'node:crypto'
import { NextResponse } from 'next/server'
import { company } from '@/lib/company'
import {
  collectFieldErrors,
  enquirySchema,
  escapeHtml,
  sanitizeHeaderValue,
  type EnquiryPayload,
} from '@/lib/enquiry'

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000
const RATE_LIMIT_MAX_REQUESTS = 5
const MIN_FORM_FILL_MS = 1500
const MAX_BODY_BYTES = 16 * 1024

// In-memory rate limiting protects single-instance deployments.
// For multi-instance serverless deployments, replace with a shared store (e.g. Redis / Upstash).
const ipHits = new Map<string, number[]>()

function getClientIp(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for')
  if (forwarded) {
    const first = forwarded.split(',')[0]?.trim()
    if (first) return first
  }
  return request.headers.get('x-real-ip')?.trim() || 'unknown'
}

function isRateLimited(ip: string): boolean {
  const now = Date.now()
  if (ipHits.size > 500) {
    for (const [key, timestamps] of ipHits) {
      const recent = timestamps.filter((t) => now - t < RATE_LIMIT_WINDOW_MS)
      if (recent.length === 0) ipHits.delete(key)
      else ipHits.set(key, recent)
    }
  }
  const recent = (ipHits.get(ip) ?? []).filter((t) => now - t < RATE_LIMIT_WINDOW_MS)
  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    ipHits.set(ip, recent)
    return true
  }
  recent.push(now)
  ipHits.set(ip, recent)
  return false
}

function buildEmailContent(data: EnquiryPayload, referenceId: string) {
  const isQuote = data.mode === 'quote'
  const heading = isQuote ? 'New Quote Request' : 'New Contact Enquiry'
  const subject = sanitizeHeaderValue(
    `[${referenceId}] ${heading}${data.product ? ` — ${data.product}` : ''} (${data.name})`,
  )

  const rows: Array<[string, string]> = [
    ['Reference ID', referenceId],
    ['Enquiry Type', isQuote ? 'Request a Quote' : 'Contact Us'],
    ['Full Name', data.name],
    ['Company', data.company || 'Not provided'],
    ['Email', data.email],
    ['Phone', data.phone || 'Not provided'],
    ['Country', data.country || 'Not provided'],
    ['Product of Interest', data.product || 'Not provided'],
    ['Required Quantity', data.quantity || 'Not provided'],
  ]
  if (isQuote || data.packaging) {
    rows.push(['Packaging Requirements', data.packaging || 'Not provided'])
  }

  const textLines = [
    `${heading} — ${company.name}`,
    '',
    ...rows.map(([label, value]) => `${label}: ${value}`),
    '',
    'Message:',
    data.message,
  ]

  const htmlRows = rows
    .map(
      ([label, value]) => `
      <tr>
        <td style="padding:8px 12px;border-bottom:1px solid #dcded6;font-weight:600;color:#123d32;width:200px;vertical-align:top;">${escapeHtml(label)}</td>
        <td style="padding:8px 12px;border-bottom:1px solid #dcded6;color:#252c29;vertical-align:top;">${escapeHtml(value)}</td>
      </tr>`,
    )
    .join('')

  const html = `
  <div style="font-family:Arial,Helvetica,sans-serif;max-width:640px;margin:0 auto;color:#252c29;">
    <div style="background:#123d32;color:#ffffff;padding:20px 24px;">
      <p style="margin:0;font-size:11px;letter-spacing:0.16em;text-transform:uppercase;color:#d5ad68;">${escapeHtml(company.name)}</p>
      <h1 style="margin:8px 0 0;font-size:22px;font-weight:400;">${escapeHtml(heading)}</h1>
    </div>
    <table style="width:100%;border-collapse:collapse;margin-top:16px;font-size:14px;">
      ${htmlRows}
    </table>
    <div style="margin-top:20px;padding:16px;background:#f5f2e9;border:1px solid #dcded6;">
      <p style="margin:0 0 8px;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:#123d32;">Message</p>
      <p style="margin:0;font-size:14px;line-height:1.6;white-space:pre-wrap;">${escapeHtml(data.message)}</p>
    </div>
  </div>`

  return { subject, text: textLines.join('\n'), html }
}

export async function POST(request: Request) {
  const contentType = request.headers.get('content-type') || ''
  if (!contentType.includes('application/json')) {
    return NextResponse.json(
      { ok: false, error: 'Unsupported content type. Please submit JSON.' },
      { status: 415 },
    )
  }

  const contentLength = Number(request.headers.get('content-length') || '0')
  if (contentLength > MAX_BODY_BYTES) {
    return NextResponse.json(
      { ok: false, error: 'Submission is too large. Please shorten your message.' },
      { status: 413 },
    )
  }

  const ip = getClientIp(request)
  if (isRateLimited(ip)) {
    return NextResponse.json(
      {
        ok: false,
        error: 'Too many enquiries submitted recently. Please wait a few minutes or email us directly.',
      },
      { status: 429 },
    )
  }

  let rawBody: string
  try {
    rawBody = await request.text()
  } catch {
    return NextResponse.json({ ok: false, error: 'Unable to read request body.' }, { status: 400 })
  }

  if (rawBody.length > MAX_BODY_BYTES) {
    return NextResponse.json(
      { ok: false, error: 'Submission is too large. Please shorten your message.' },
      { status: 413 },
    )
  }

  let json: unknown
  try {
    json = JSON.parse(rawBody)
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid JSON payload.' }, { status: 400 })
  }

  const parsed = enquirySchema.safeParse(json)
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: 'Please check the highlighted fields and try again.',
        fieldErrors: collectFieldErrors(parsed.error),
      },
      { status: 400 },
    )
  }

  const data = parsed.data

  // Honeypot trap: silently succeed for bots that fill hidden fields.
  if (data.website && data.website.trim().length > 0) {
    return NextResponse.json({ ok: true, referenceId: 'BPI-RECEIVED' }, { status: 200 })
  }

  // Timing check: reject instant automated submissions.
  if (typeof data.formLoadedAt === 'number') {
    const elapsed = Date.now() - data.formLoadedAt
    if (elapsed >= 0 && elapsed < MIN_FORM_FILL_MS) {
      return NextResponse.json(
        { ok: false, error: 'Submission was received too quickly. Please review your details and try again.' },
        { status: 400 },
      )
    }
  }

  const apiKey = process.env.RESEND_API_KEY?.trim()
  const fromEmail = process.env.ENQUIRY_FROM_EMAIL?.trim()
  const toEmail = process.env.ENQUIRY_TO_EMAIL?.trim() || company.email

  if (!apiKey || !fromEmail) {
    return NextResponse.json(
      {
        ok: false,
        configured: false,
        error: `Email delivery is not configured yet on this server. Please send your enquiry directly to ${company.email} or via WhatsApp.`,
      },
      { status: 503 },
    )
  }

  const referenceId = `BPI-${randomBytes(3).toString('hex').toUpperCase()}`
  const { subject, text, html } = buildEmailContent(data, referenceId)

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: sanitizeHeaderValue(data.email),
        subject,
        text,
        html,
      }),
      signal: AbortSignal.timeout(10000),
    })

    if (!response.ok) {
      const errorText = await response.text().catch(() => '')
      console.error('Resend API error:', response.status, errorText)
      return NextResponse.json(
        {
          ok: false,
          error: `We could not deliver your enquiry right now. Please try again or email ${company.email} directly.`,
        },
        { status: 502 },
      )
    }

    return NextResponse.json({ ok: true, referenceId }, { status: 200 })
  } catch (error) {
    console.error('Enquiry email delivery failed:', error)
    return NextResponse.json(
      {
        ok: false,
        error: `We could not deliver your enquiry right now. Please try again or email ${company.email} directly.`,
      },
      { status: 502 },
    )
  }
}
