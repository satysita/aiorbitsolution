export function required(value, label) {
  if (!String(value ?? '').trim()) return `${label} is required.`
  return ''
}

export function validateEmail(value) {
  const email = String(value ?? '').trim()
  if (!email) return 'Email is required.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return 'Enter a valid email address.'
  return ''
}

export function validateMobile(value) {
  const digits = String(value ?? '').replace(/\s+/g, '')
  if (!digits) return 'Mobile number is required.'
  if (!/^[6-9]\d{9}$/.test(digits)) return 'Enter a 10-digit Indian mobile number.'
  return ''
}

export function validateConsent(checked) {
  if (!checked) return 'Please confirm that we may contact you about this enquiry.'
  return ''
}

export function firstError(errors) {
  return Object.values(errors).find(Boolean) || ''
}
