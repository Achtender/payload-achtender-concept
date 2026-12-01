import configPromise from '@payload-config'
import { getPayload } from 'payload'

import { HONEYPOT_FIELD } from '@/components/forms/config'

type Submission = {
  form?: number | string
  submissionData?: { field: string; value: string }[]
  [HONEYPOT_FIELD]?: string
}

/**
 * Placeholder endpoint for form submissions.
 *
 * TODO: Replace with Payload's `/api/form-submissions` (see components/forms/config.ts)
 * once SMTP is configured. Until then submissions are validated and logged
 * (without personal data) but not stored and not emailed.
 */
export async function POST(request: Request): Promise<Response> {
  let body: Submission

  try {
    body = (await request.json()) as Submission
  } catch {
    return Response.json({ error: 'Ungültige Anfrage' }, { status: 400 })
  }

  // Silently accept bot submissions without processing them.
  if (body[HONEYPOT_FIELD]) {
    return Response.json({ ok: true }, { status: 202 })
  }

  if (!body.form || !Array.isArray(body.submissionData)) {
    return Response.json({ error: 'Formular oder Daten fehlen' }, { status: 400 })
  }

  const payload = await getPayload({ config: configPromise })
  const form = await payload
    .findByID({ collection: 'forms', id: body.form, depth: 0 })
    .catch(() => null)

  if (!form) {
    return Response.json({ error: 'Formular nicht gefunden' }, { status: 404 })
  }

  const missing = (form.fields ?? [])
    .filter((field) => 'required' in field && field.required && 'name' in field)
    .map((field) => (field as { name: string }).name)
    .filter((name) => {
      const value = body.submissionData?.find((entry) => entry.field === name)?.value
      return !value || value === 'Nein'
    })

  if (missing.length) {
    return Response.json({ error: 'Pflichtfelder fehlen', fields: missing }, { status: 400 })
  }

  payload.logger.info(
    `Form submission received for "${form.title}" (${body.submissionData.length} fields). ` +
      'Placeholder endpoint: not stored, no email sent.',
  )

  return Response.json({ ok: true, placeholder: true }, { status: 202 })
}
