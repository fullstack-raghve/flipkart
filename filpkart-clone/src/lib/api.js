const BASE_URL = (import.meta.env.VITE_API_URL || 'http://localhost:3001').replace(/\/+$/, '');

class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

function resolveAssetUrl(value) {
  if (!value) return '';
  if (/^https?:\/\//i.test(value) || value.startsWith('data:')) return value;
  return `${BASE_URL}${value.startsWith('/') ? value : `/${value}`}`;
}

function normalizeProduct(product) {
  if (!product) return product;

  return {
    ...product,
    thumbnail: resolveAssetUrl(product.thumbnail),
    images: Array.isArray(product.images) ? product.images.map(resolveAssetUrl) : [],
  };
}

function normalizeCategory(category) {
  if (!category) return category;
  if (typeof category === 'string') {
    return {
      slug: category,
      name: category.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
      image: '',
    };
  }

  return {
    ...category,
    image: resolveAssetUrl(category.image),
  };
}

function normalizeHeroBanner(banner) {
  if (!banner) return banner;

  return {
    ...banner,
    image: resolveAssetUrl(banner.image),
    subtitle: banner.subtitle ?? '',
    ctaText: banner.ctaText ?? '',
    ctaLink: banner.ctaLink ?? '',
    isActive: banner.isActive ?? true,
    sortOrder: banner.sortOrder ?? 0,
  };
}

async function request(path) {
  const ctrl = new AbortController();
  const tid = setTimeout(() => ctrl.abort(), 15_000);

  try {
    const res = await fetch(`${BASE_URL}${path}`, { signal: ctrl.signal });
    if (!res.ok) {
      throw new ApiError(`Request failed: ${path}`, res.status);
    }
    return res.json();
  } finally {
    clearTimeout(tid);
  }
}

export async function getProducts({ limit = 20, skip = 0, sortBy = '', order = 'asc' } = {}) {
  const params = new URLSearchParams({ limit: String(limit), skip: String(skip) });
  if (sortBy) {
    params.set('sortBy', sortBy);
    params.set('order', order);
  }

  const data = await request(`/products?${params}`);
  return {
    ...data,
    products: Array.isArray(data.products) ? data.products.map(normalizeProduct) : [],
  };
}

export async function searchProducts({ q, limit = 20, skip = 0 }) {
  const params = new URLSearchParams({ q, limit: String(limit), skip: String(skip) });
  const data = await request(`/products/search?${params}`);

  return {
    ...data,
    products: Array.isArray(data.products) ? data.products.map(normalizeProduct) : [],
  };
}

export async function getProductsByCategory(category, { limit = 20, skip = 0 } = {}) {
  const params = new URLSearchParams({ limit: String(limit), skip: String(skip) });
  const data = await request(`/products/category/${encodeURIComponent(category)}?${params}`);

  return {
    ...data,
    products: Array.isArray(data.products) ? data.products.map(normalizeProduct) : [],
  };
}

export async function getProduct(id) {
  const data = await request(`/products/${id}`);
  return normalizeProduct(data);
}

export async function getCategories() {
  const data = await request('/categories');
  return Array.isArray(data) ? data.map(normalizeCategory) : [];
}

export async function getHeroBanners() {
  const data = await request('/banners/hero');
  return Array.isArray(data) ? data.map(normalizeHeroBanner) : [];
}

export { BASE_URL, resolveAssetUrl };
