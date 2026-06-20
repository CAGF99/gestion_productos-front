export function formatCurrency(value) {
  const number = Number(value)
  if (Number.isNaN(number)) return value
  return new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'USD' }).format(number)
}
