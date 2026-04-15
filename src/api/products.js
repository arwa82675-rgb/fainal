const API_BASE = 'https://ecommerce.routemisr.com/api/v1';

function buildQuery(params) {
  const q = new URLSearchParams();
  if (params?.keyword) q.set('keyword', params.keyword);
  if (params?.page) q.set('page', String(params.page));
  if (params?.limit) q.set('limit', String(params.limit));
  if (params?.sort) q.set('sort', params.sort);
  if (params?.priceGte != null && params.priceGte !== '') q.set('price[gte]', String(params.priceGte));
  if (params?.priceLte != null && params.priceLte !== '') q.set('price[lte]', String(params.priceLte));
  if (Array.isArray(params?.brands)) params.brands.filter(Boolean).forEach((id) => q.append('brand', id));
  if (Array.isArray(params?.categories)) params.categories.filter(Boolean).forEach((id) => q.append('category[in]', id));
  return q.toString();
}

export async function getAllProducts() {
  const res = await fetch(`${API_BASE}/products`);
  let data = {};
  try {
    data = await res.json();
  } catch {
    data = {};
  }
  if (!res.ok) {
    throw new Error(typeof data?.message === 'string' ? data.message : 'Failed to load products.');
  }
  return Array.isArray(data?.data) ? data.data : [];
}

export async function getProductsByBrand(brandId) {
  const res = await fetch(`${API_BASE}/products?brand=${encodeURIComponent(brandId)}`);
  let data = {};
  try {
    data = await res.json();
  } catch {
    data = {};
  }
  if (!res.ok) {
    throw new Error(typeof data?.message === 'string' ? data.message : 'Failed to load products.');
  }
  return Array.isArray(data?.data) ? data.data : [];
}

export async function searchProducts(params) {
  const qs = buildQuery(params);
  const res = await fetch(`${API_BASE}/products${qs ? `?${qs}` : ''}`);
  let data = {};
  try {
    data = await res.json();
  } catch {
    data = {};
  }
  if (!res.ok) {
    throw new Error(typeof data?.message === 'string' ? data.message : 'Failed to load products.');
  }
  return {
    items: Array.isArray(data?.data) ? data.data : [],
    paginationResult: data?.paginationResult ?? null,
    metadata: data?.metadata ?? null,
  };
}

