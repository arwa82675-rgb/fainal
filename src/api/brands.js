const API_BASE = 'https://ecommerce.routemisr.com/api/v1';

async function parseJson(res) {
  try {
    return await res.json();
  } catch {
    return {};
  }
}

function errorMessage(data, fallback) {
  if (typeof data?.message === 'string' && data.message) return data.message;
  return fallback;
}

export async function getAllBrands() {
  const res = await fetch(`${API_BASE}/brands`);
  const data = await parseJson(res);
  if (!res.ok) throw new Error(errorMessage(data, 'Failed to load brands.'));
  return Array.isArray(data?.data) ? data.data : [];
}

export async function getBrand(brandId) {
  const res = await fetch(`${API_BASE}/brands/${brandId}`);
  const data = await parseJson(res);
  if (!res.ok) throw new Error(errorMessage(data, 'Failed to load brand.'));
  return data?.data ?? null;
}

