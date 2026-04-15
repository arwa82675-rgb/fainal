const API_BASE = 'https://ecommerce.routemisr.com/api/v1';

function formatError(data, fallbackMessage = 'Signup failed. Please check your details.') {
  if (!data || typeof data !== 'object') return 'Something went wrong. Please try again.';
  if (typeof data.message === 'string' && data.message) return data.message;
  if (Array.isArray(data.errors)) return data.errors.map((e) => e.msg || e.message || e).join(', ');
  if (data.errors && typeof data.errors === 'object') {
    const parts = [];
    for (const key of Object.keys(data.errors)) {
      const v = data.errors[key];
      if (Array.isArray(v)) parts.push(...v);
      else if (typeof v === 'string') parts.push(v);
    }
    if (parts.length) return parts.join(' ');
  }
  return fallbackMessage;
}

/**
 * POST /auth/signup — matches Route E-commerce App Postman collection.
 * Body: { name, email, password, rePassword, phone }
 */
export async function signup({ name, email, password, rePassword, phone }) {
  const res = await fetch(`${API_BASE}/auth/signup`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email, password, rePassword, phone }),
  });
  let data = {};
  try {
    data = await res.json();
  } catch {
    data = {};
  }
  if (!res.ok) {
    throw new Error(formatError(data));
  }
  return data;
}

/**
 * POST /auth/signin — matches Route E-commerce App Postman collection (Authentication → signin).
 * Body: { email, password }
 */
export async function signin({ email, password }) {
  const res = await fetch(`${API_BASE}/auth/signin`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  let data = {};
  try {
    data = await res.json();
  } catch {
    data = {};
  }
  if (!res.ok) {
    throw new Error(formatError(data));
  }
  return data;
}

/**
 * POST /auth/forgotPasswords — matches Postman (Authentication → Forgot Password).
 * Body: { email }
 */
export async function forgotPassword({ email }) {
  const res = await fetch(`${API_BASE}/auth/forgotPasswords`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email }),
  });
  let data = {};
  try {
    data = await res.json();
  } catch {
    data = {};
  }
  if (!res.ok) {
    throw new Error(formatError(data, 'Request failed. Please try again.'));
  }
  return data;
}

/**
 * POST /auth/verifyResetCode — matches Postman (Authentication → Verify Reset Code).
 * Body: { resetCode }
 */
export async function verifyResetCode({ resetCode }) {
  const res = await fetch(`${API_BASE}/auth/verifyResetCode`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ resetCode }),
  });
  let data = {};
  try {
    data = await res.json();
  } catch {
    data = {};
  }
  if (!res.ok) {
    throw new Error(formatError(data, 'Verification failed. Please check your code.'));
  }
  return data;
}

/**
 * PUT /auth/resetPassword — matches Postman (Authentication → Reset Password).
 * Body: { email, newPassword }
 */
export async function resetPassword({ email, newPassword }) {
  const res = await fetch(`${API_BASE}/auth/resetPassword`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, newPassword }),
  });
  let data = {};
  try {
    data = await res.json();
  } catch {
    data = {};
  }
  if (!res.ok) {
    throw new Error(formatError(data, 'Password reset failed. Please try again.'));
  }
  return data;
}
