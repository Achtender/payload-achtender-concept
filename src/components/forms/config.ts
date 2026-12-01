/**
 * Where forms are submitted to.
 *
 * TODO: Until SMTP is configured for Payload, submissions go to a placeholder
 * endpoint that accepts and logs them but neither stores nor emails them.
 * Once an email adapter is set up in payload.config.ts, change this to
 * `/api/form-submissions` so the form-builder plugin stores submissions and
 * sends the emails configured on each form.
 */
export const FORM_SUBMIT_ENDPOINT = '/next/form-submit/'

/** Hidden field that bots tend to fill in; submissions with a value are dropped. */
export const HONEYPOT_FIELD = 'website_url'
