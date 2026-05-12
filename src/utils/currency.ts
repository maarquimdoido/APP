export function formatCurrency(value: number, currency = "EUR", locale = "pt-PT") {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    maximumFractionDigits: 2,
  }).format(value);
}
