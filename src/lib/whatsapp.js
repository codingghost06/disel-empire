import { business } from '../data/business'

// Builds a wa.me link with a prefilled message.
export function buildWhatsAppUrl(message) {
  return `${business.whatsappBase}?text=${encodeURIComponent(message)}`
}

export function brandMessage(brand) {
  return `Assalam-o-Alaikum, I’m interested in ${brand.name} ${brand.category.noun}. Please share availability and details.`
}

export function categoryMessage(category) {
  return `Assalam-o-Alaikum, I’m interested in ${category.noun}. Please share availability and details.`
}

export const generalMessage =
  'Assalam-o-Alaikum, I’d like to make an inquiry. Please share availability and details.'
