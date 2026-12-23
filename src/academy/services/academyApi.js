/**
 * Academy form API.
 *
 * No backend is connected in this project yet.
 * Set VITE_ACADEMY_API_URL when a real server is ready.
 * Do not put API secrets in this file or in frontend env values.
 *
 * Expected endpoints (POST, JSON body = form fields):
 * - /api/academy/counselling
 * - /api/academy/admission
 * - /api/academy/assessment
 * - /api/academy/course-enquiry
 * - /api/academy/contact
 *
 * Success: any 2xx response. Assessment may return { summary: string }.
 * The summary is shown only when the server sends it.
 */

export const academyEndpoints = {
  counselling: '/api/academy/counselling',
  admission: '/api/academy/admission',
  assessment: '/api/academy/assessment',
  courseEnquiry: '/api/academy/course-enquiry',
  contact: '/api/academy/contact',
}

const notConfiguredMessage =
  'Online submission is not connected yet. Your details were not saved on a server.'

export function isAcademyApiConfigured() {
  return Boolean(import.meta.env.VITE_ACADEMY_API_URL?.trim())
}

export async function submitAcademyForm(endpoint, payload) {
  const base = import.meta.env.VITE_ACADEMY_API_URL?.trim()

  if (!base) {
    return {
      ok: false,
      status: 'not_configured',
      message: notConfiguredMessage,
    }
  }

  try {
    const response = await fetch(`${base.replace(/\/$/, '')}${endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })

    const data = await response.json().catch(() => ({}))

    if (!response.ok) {
      return {
        ok: false,
        status: 'error',
        message: 'The server could not accept this form. Please try WhatsApp or phone.',
      }
    }

    return {
      ok: true,
      status: 'sent',
      message: 'Your enquiry was submitted. The Academy team can now review it.',
      data,
    }
  } catch {
    return {
      ok: false,
      status: 'error',
      message: 'The form could not reach the server. Please try WhatsApp or phone.',
    }
  }
}
