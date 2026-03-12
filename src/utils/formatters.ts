export function formatNumber(value: number, locale: string, decimals = 0): string {
  return value.toLocaleString(locale, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

export function formatCurrency(
  value: number,
  symbol: string,
  locale: string,
  decimals = 0
): string {
  return `${symbol}${formatNumber(value, locale, decimals)}`;
}

export function formatDate(value: Date, locale: string): string {
  return value.toLocaleDateString(locale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}
