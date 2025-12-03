export function formatDate(date: Date | string): string {
  const d = new Date(date);
  return d.toLocaleDateString('pl-PL', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('pl-PL', {
    style: 'currency',
    currency: 'PLN',
  }).format(price);
}

export function formatRating(rating: number): string {
  return rating.toFixed(1);
}

export function truncateText(
  text: string,
  maxLength: number
): string {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
}
