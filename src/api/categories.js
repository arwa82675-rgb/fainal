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

export async function getAllCategories() {
  const res = await fetch(`${API_BASE}/categories`);
  const data = await parseJson(res);
  if (!res.ok) throw new Error(errorMessage(data, 'Failed to load categories.'));
  return Array.isArray(data?.data) ? data.data : [];
}

export async function getCategory(categoryId) {
  const res = await fetch(`${API_BASE}/categories/${categoryId}`);
  const data = await parseJson(res);
  if (!res.ok) throw new Error(errorMessage(data, 'Failed to load category.'));
  return data?.data ?? null;
}

export async function getSubcategoriesOnCategory(categoryId) {
  const res = await fetch(`${API_BASE}/categories/${categoryId}/subcategories`);
  const data = await parseJson(res);
  if (!res.ok) throw new Error(errorMessage(data, 'Failed to load subcategories.'));
  return Array.isArray(data?.data) ? data.data : [];
}

