export const academyInfo = {
  name: 'AI Orbit Academy',
  parent: 'AI Orbit Solution',
  phoneDisplay: '+91 85120 74075',
  phoneTel: '+918512074075',
  whatsapp: '918512074075',
  email: 'aiorbitsolution@gmail.com',
  logo: '/ai-orbit-logo.webp',
}

export function whatsappUrl(message) {
  return `https://wa.me/${academyInfo.whatsapp}?text=${encodeURIComponent(message)}`
}
