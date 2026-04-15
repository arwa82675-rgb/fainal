import { SHAWL_IMAGES } from './productDetailsMedia';

function normalizeImageUrl(entry) {
  if (!entry) return null;
  if (typeof entry === 'string') return entry;
  if (typeof entry === 'object') {
    return entry.secure_url || entry.url || entry.image || null;
  }
  return null;
}

/** Gallery sources: API images or cover repeated to four slots, else demo shawl images. */
export function getGalleryImages(product) {
  if (!product) return SHAWL_IMAGES;

  const fromApi = Array.isArray(product.images)
    ? product.images.map(normalizeImageUrl).filter(Boolean)
    : [];

  if (fromApi.length >= 4) return fromApi.slice(0, 4);
  if (fromApi.length > 0) {
    const padded = [...fromApi];
    while (padded.length < 4) padded.push(fromApi[0]);
    return padded;
  }

  const cover = normalizeImageUrl(product.imageCover);
  if (cover) return [cover, cover, cover, cover];

  return SHAWL_IMAGES;
}

export function stripHtml(html) {
  if (!html || typeof html !== 'string') return '';
  return html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
}

export function buildStars(value) {
  const n = Math.min(5, Math.max(0, Number(value) || 0));
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    if (n >= i) stars.push('full');
    else if (n >= i - 0.5) stars.push('half');
    else stars.push('empty');
  }
  return stars;
}
