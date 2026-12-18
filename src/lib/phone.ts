/** "888.611.0737" -> "tel:+18886110737" */
export function telHref(phone: string) {
  const digits = phone.replace(/\D/g, '')
  return `tel:+${digits.length === 10 ? `1${digits}` : digits}`
}
