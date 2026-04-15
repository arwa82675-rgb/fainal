import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import TopBar from '../components/TopBar';
import Navbar from '../components/Navbar';
import SignUpFeaturesBanner from '../components/signUp/SignUpFeaturesBanner';
import ProductDetailsSiteFooter from '../components/productDetails/ProductDetailsSiteFooter';
import { getAllBrands } from '../api/brands';
import { getAllCategories } from '../api/categories';
import { searchProducts } from '../api/products';
import ProductGridCard from '../components/products/ProductGridCard';

function toInt(v, fallback = '') {
  const n = Number(v);
  return Number.isFinite(n) ? n : fallback;
}

function uniq(arr) {
  return Array.from(new Set(arr.filter(Boolean)));
}

function pageCountFrom(paginationResult, metadata) {
  const pages = Number(paginationResult?.numberOfPages);
  if (Number.isFinite(pages) && pages > 0) return pages;
  const total = Number(metadata?.total);
  const limit = Number(paginationResult?.limit);
  if (Number.isFinite(total) && Number.isFinite(limit) && limit > 0) return Math.max(1, Math.ceil(total / limit));
  return 1;
}

function buildPageRange(current, total) {
  const c = Math.max(1, Math.min(total, current));
  const start = Math.max(1, c - 2);
  const end = Math.min(total, c + 2);
  const out = [];
  for (let i = start; i <= end; i += 1) out.push(i);
  return out;
}

export default function ProductsSearchPage() {
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();

  const keyword = params.get('q') || '';
  const page = toInt(params.get('page'), 1) || 1;
  const sortUi = params.get('sort') || 'relevance';
  const view = params.get('view') || 'grid';

  const selectedCategories = uniq(params.getAll('category'));
  const selectedBrands = uniq(params.getAll('brand'));
  const minPrice = params.get('min') || '';
  const maxPrice = params.get('max') || '';

  const [cats, setCats] = useState([]);
  const [brands, setBrands] = useState([]);
  const [loadingFilters, setLoadingFilters] = useState(true);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [items, setItems] = useState([]);
  const [paginationResult, setPaginationResult] = useState(null);
  const [metadata, setMetadata] = useState(null);

  const apiSort = useMemo(() => {
    if (sortUi === 'price_asc') return 'price';
    if (sortUi === 'price_desc') return '-price';
    if (sortUi === 'rating') return '-ratingsAverage';
    return '';
  }, [sortUi]);

  useEffect(() => {
    let ignore = false;
    async function loadFilters() {
      setLoadingFilters(true);
      try {
        const [c, b] = await Promise.all([getAllCategories(), getAllBrands()]);
        if (!ignore) {
          setCats(c);
          setBrands(b);
        }
      } finally {
        if (!ignore) setLoadingFilters(false);
      }
    }
    loadFilters();
    return () => {
      ignore = true;
    };
  }, []);

  useEffect(() => {
    let ignore = false;
    async function load() {
      setLoading(true);
      setError('');
      try {
        const res = await searchProducts({
          keyword: keyword.trim() || undefined,
          page,
          limit: 12,
          sort: apiSort || undefined,
          priceGte: minPrice !== '' ? minPrice : undefined,
          priceLte: maxPrice !== '' ? maxPrice : undefined,
          brands: selectedBrands,
          categories: selectedCategories,
        });
        if (!ignore) {
          setItems(res.items);
          setPaginationResult(res.paginationResult);
          setMetadata(res.metadata);
        }
      } catch (e) {
        if (!ignore) setError(e.message || 'Failed to load products.');
      } finally {
        if (!ignore) setLoading(false);
      }
    }
    load();
    return () => {
      ignore = true;
    };
  }, [keyword, page, apiSort, minPrice, maxPrice, selectedBrands.join('|'), selectedCategories.join('|')]);

  function updateParam(next) {
    const p = new URLSearchParams(params);
    next(p);
    if (!p.get('page')) p.set('page', '1');
    setParams(p);
  }

  function toggleMulti(key, value) {
    const p = new URLSearchParams(params);
    const all = p.getAll(key);
    if (all.includes(value)) {
      const remaining = all.filter((v) => v !== value);
      p.delete(key);
      remaining.forEach((v) => p.append(key, v));
    } else {
      p.append(key, value);
    }
    p.set('page', '1');
    setParams(p);
  }

  const totalPages = pageCountFrom(paginationResult, metadata);
  const pages = buildPageRange(page, totalPages);

  return (
    <div className="min-vh-100 d-flex flex-column bg-white">
      <TopBar />
      <Navbar />

      <main className="flex-grow-1 bg-white">
        <div className="container py-3 py-lg-4">
          <div className="small text-muted mb-2">Home / Search Results</div>

          <div className="mb-3">
            <div className="input-group">
              <span className="input-group-text bg-white border-end-0 rounded-start-pill ps-3">
                <i className="bi bi-search text-muted"></i>
              </span>
              <input
                className="form-control border-start-0 rounded-end-pill"
                placeholder="Search for products..."
                value={keyword}
                onChange={(e) => {
                  const p = new URLSearchParams(params);
                  p.set('q', e.target.value);
                  p.set('page', '1');
                  setParams(p);
                }}
              />
            </div>
          </div>

          <div className="row g-4">
            <aside className="col-lg-3">
              <div className="border rounded-4 p-3">
                <div className="fw-bold small mb-3">Categories</div>
                {loadingFilters ? (
                  <div className="text-center py-3">
                    <div className="spinner-border spinner-border-sm text-success" role="status">
                      <span className="visually-hidden">Loading...</span>
                    </div>
                  </div>
                ) : (
                  <div className="vstack gap-2">
                    {cats.slice(0, 8).map((c) => (
                      <label key={c._id} className="form-check small mb-0">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          checked={selectedCategories.includes(c._id)}
                          onChange={() => toggleMulti('category', c._id)}
                        />
                        <span className="form-check-label">{c.name}</span>
                      </label>
                    ))}
                  </div>
                )}

                <hr className="my-3" />

                <div className="fw-bold small mb-3">Price Range</div>
                <div className="row g-2 mb-2">
                  <div className="col-6">
                    <label className="small text-muted mb-1">Min (EGP)</label>
                    <input
                      className="form-control form-control-sm"
                      value={minPrice}
                      onChange={(e) => updateParam((p) => (e.target.value ? p.set('min', e.target.value) : p.delete('min')))}
                    />
                  </div>
                  <div className="col-6">
                    <label className="small text-muted mb-1">Max (EGP)</label>
                    <input
                      className="form-control form-control-sm"
                      value={maxPrice}
                      onChange={(e) => updateParam((p) => (e.target.value ? p.set('max', e.target.value) : p.delete('max')))}
                    />
                  </div>
                </div>
                <div className="d-flex flex-wrap gap-2">
                  {[
                    { label: 'Under 500', max: '500' },
                    { label: 'Under 1K', max: '1000' },
                    { label: 'Under 2K', max: '2000' },
                    { label: 'Under 10K', max: '10000' },
                    { label: 'No limit', max: '' },
                  ].map((b) => (
                    <button
                      key={b.label}
                      type="button"
                      className="btn btn-light btn-sm border"
                      onClick={() =>
                        updateParam((p) => {
                          if (b.max) p.set('max', b.max);
                          else p.delete('max');
                        })
                      }
                    >
                      {b.label}
                    </button>
                  ))}
                </div>

                <hr className="my-3" />

                <div className="fw-bold small mb-3">Brands</div>
                {loadingFilters ? (
                  <div className="text-center py-3">
                    <div className="spinner-border spinner-border-sm text-success" role="status">
                      <span className="visually-hidden">Loading...</span>
                    </div>
                  </div>
                ) : (
                  <div className="vstack gap-2">
                    {brands.slice(0, 8).map((b) => (
                      <label key={b._id} className="form-check small mb-0">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          checked={selectedBrands.includes(b._id)}
                          onChange={() => toggleMulti('brand', b._id)}
                        />
                        <span className="form-check-label">{b.name}</span>
                      </label>
                    ))}
                  </div>
                )}
              </div>
            </aside>

            <section className="col-lg-9">
              <div className="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-3">
                <div className="btn-group" role="group" aria-label="View mode">
                  <button
                    type="button"
                    className={`btn btn-sm ${view === 'grid' ? 'btn-success' : 'btn-outline-success'}`}
                    onClick={() => updateParam((p) => p.set('view', 'grid'))}
                  >
                    <i className="bi bi-grid-fill"></i>
                  </button>
                  <button
                    type="button"
                    className={`btn btn-sm ${view === 'list' ? 'btn-success' : 'btn-outline-success'}`}
                    onClick={() => updateParam((p) => p.set('view', 'list'))}
                  >
                    <i className="bi bi-list"></i>
                  </button>
                </div>

                <div className="d-flex align-items-center gap-2 ms-auto">
                  <span className="small text-muted">Sort by</span>
                  <select
                    className="form-select form-select-sm"
                    value={sortUi}
                    onChange={(e) => updateParam((p) => p.set('sort', e.target.value))}
                  >
                    <option value="relevance">Relevance</option>
                    <option value="price_asc">Price: Low to High</option>
                    <option value="price_desc">Price: High to Low</option>
                    <option value="rating">Top Rated</option>
                  </select>
                </div>
              </div>

              {loading ? (
                <div className="text-center py-5">
                  <div className="spinner-border text-success" role="status">
                    <span className="visually-hidden">Loading...</span>
                  </div>
                </div>
              ) : error ? (
                <div className="alert alert-danger">{error}</div>
              ) : items.length === 0 ? (
                <div className="border rounded-4 p-4 p-lg-5 text-center">
                  <div className="rounded-circle bg-light d-inline-flex align-items-center justify-content-center p-4 mb-3">
                    <i className="bi bi-search fs-3 text-muted"></i>
                  </div>
                  <div className="fw-bold text-dark mb-2">No Products Found</div>
                  <div className="small text-muted mb-4">
                    Try adjusting your search or filters to find what you&apos;re looking for.
                  </div>
                  <button
                    type="button"
                    className="btn btn-success px-4 py-2 fw-semibold rounded-3"
                    onClick={() => {
                      setParams({ page: '1' });
                    }}
                  >
                    Clear Filters
                  </button>
                </div>
              ) : view === 'list' ? (
                <div className="vstack gap-3">
                  {items.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      className="btn text-start p-0 border-0 bg-transparent"
                      onClick={() => navigate('/product', { state: { product: p } })}
                    >
                      <div className="border rounded-4 p-3 d-flex align-items-center gap-3">
                        <img
                          src={p.imageCover}
                          alt={p.title}
                          width="72"
                          height="72"
                          className="rounded-3 border bg-light object-fit-cover flex-shrink-0"
                        />
                        <div className="flex-grow-1 overflow-hidden">
                          <div className="small text-success fw-semibold">{p.category?.name}</div>
                          <div className="fw-semibold text-truncate">{p.title}</div>
                          <div className="small text-muted text-truncate">{p.description}</div>
                        </div>
                        <div className="text-end">
                          <div className="fw-bold text-success">{p.priceAfterDiscount ?? p.price} EGP</div>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="row row-cols-2 row-cols-md-3 row-cols-lg-4 g-3 g-lg-4">
                  {items.map((p) => (
                    <ProductGridCard key={p.id} product={p} />
                  ))}
                </div>
              )}

              <nav className="mt-4 d-flex justify-content-center" aria-label="Pagination">
                <ul className="pagination pagination-sm mb-0">
                  <li className={`page-item ${page <= 1 ? 'disabled' : ''}`}>
                    <button className="page-link" onClick={() => updateParam((p) => p.set('page', String(page - 1)))} type="button">
                      ‹
                    </button>
                  </li>
                  {pages.map((n) => (
                    <li key={n} className={`page-item ${n === page ? 'active' : ''}`}>
                      <button className="page-link" onClick={() => updateParam((p) => p.set('page', String(n)))} type="button">
                        {n}
                      </button>
                    </li>
                  ))}
                  <li className={`page-item ${page >= totalPages ? 'disabled' : ''}`}>
                    <button className="page-link" onClick={() => updateParam((p) => p.set('page', String(page + 1)))} type="button">
                      ›
                    </button>
                  </li>
                </ul>
              </nav>
            </section>
          </div>
        </div>
      </main>

      <SignUpFeaturesBanner />
      <ProductDetailsSiteFooter />
    </div>
  );
}

