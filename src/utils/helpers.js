/**
 * Truncate text to a specified max length with ellipsis
 */
export function truncate(text, maxLength = 100) {
  if (!text || text.length <= maxLength) return text;
  return text.slice(0, maxLength).trim() + '…';
}

/**
 * Format price to USD currency string
 */
export function formatPrice(price) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(price);
}

/**
 * Capitalise first letter of each word in a category slug
 */
export function formatCategory(category) {
  return category
    .split(' ')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

/**
 * Render star rating as a filled/empty string
 */
export function formatRating(rate, count) {
  const filled = Math.round(rate);
  const stars = '★'.repeat(filled) + '☆'.repeat(5 - filled);
  return { stars, label: `${rate} (${count} reviews)` };
}
