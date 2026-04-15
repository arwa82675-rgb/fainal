import React, { useMemo, useState } from 'react';
import { stripHtml } from './productDetailsUtils';

export default function ProductDetailsTabs({ product }) {
  const [tab, setTab] = useState('details');

  const reviewCount = product?.ratingsQuantity ?? 18;

  const aboutText = useMemo(() => {
    if (product?.description) {
      const plain = stripHtml(product.description);
      if (plain.length > 0) return plain;
    }
    return "This elegant woman shawl is designed for everyday comfort and style. Lightweight yet warm, it layers beautifully over casual or formal outfits and is crafted with attention to detail for long-lasting wear.";
  }, [product]);

  const categoryName = product?.category?.name ?? "Women's Fashion";
  const subName = product?.subcategory?.name ?? "Women's Clothing";
  const brandName =
    typeof product?.brand === 'string' ? product.brand : product?.brand?.name ?? 'DeFacto';
  const soldDisplay = product?.sold != null ? String(product.sold) : '1,240+';

  return (
    <section className="py-5 bg-white border-top">
      <div className="container">
        <ul className="nav nav-underline flex-nowrap overflow-auto mb-4 gap-2 gap-md-0" role="tablist">
          <li className="nav-item" role="presentation">
            <button
              type="button"
              className={`nav-link px-3 px-md-4 py-3 fw-semibold text-nowrap ${tab === 'details' ? 'active text-success' : 'text-secondary'}`}
              onClick={() => setTab('details')}
            >
              Product Details
            </button>
          </li>
          <li className="nav-item" role="presentation">
            <button
              type="button"
              className={`nav-link px-3 px-md-4 py-3 fw-semibold text-nowrap ${tab === 'reviews' ? 'active text-success' : 'text-secondary'}`}
              onClick={() => setTab('reviews')}
            >
              Reviews ({reviewCount})
            </button>
          </li>
          <li className="nav-item" role="presentation">
            <button
              type="button"
              className={`nav-link px-3 px-md-4 py-3 fw-semibold text-nowrap ${tab === 'shipping' ? 'active text-success' : 'text-secondary'}`}
              onClick={() => setTab('shipping')}
            >
              Shipping &amp; Returns
            </button>
          </li>
        </ul>

        {tab === 'details' && (
          <div>
            <h2 className="h5 fw-bold mb-3">About this Product</h2>
            <p className="text-muted mb-4 lh-lg">{aboutText}</p>
            <div className="row g-4">
              <div className="col-md-6">
                <h3 className="h6 fw-bold mb-3">Product Information</h3>
                <dl className="row small mb-0">
                  <dt className="col-5 text-muted fw-normal">Category</dt>
                  <dd className="col-7 fw-semibold text-dark mb-2">{categoryName}</dd>
                  <dt className="col-5 text-muted fw-normal">Subcategory</dt>
                  <dd className="col-7 fw-semibold text-dark mb-2">{subName}</dd>
                  <dt className="col-5 text-muted fw-normal">Brand</dt>
                  <dd className="col-7 fw-semibold text-dark mb-2">{brandName}</dd>
                  <dt className="col-5 text-muted fw-normal">Items Sold</dt>
                  <dd className="col-7 fw-semibold text-dark mb-0">{soldDisplay}</dd>
                </dl>
              </div>
              <div className="col-md-6">
                <h3 className="h6 fw-bold mb-3">Key Features</h3>
                <ul className="list-unstyled small mb-0">
                  <li className="d-flex align-items-start mb-2">
                    <i className="bi bi-check-lg text-success me-2 fs-5"></i>
                    <span className="text-dark">Premium Quality</span>
                  </li>
                  <li className="d-flex align-items-start mb-2">
                    <i className="bi bi-check-lg text-success me-2 fs-5"></i>
                    <span className="text-dark">100% Authentic</span>
                  </li>
                  <li className="d-flex align-items-start mb-2">
                    <i className="bi bi-check-lg text-success me-2 fs-5"></i>
                    <span className="text-dark">Fast &amp; Secure Packaging</span>
                  </li>
                  <li className="d-flex align-items-start">
                    <i className="bi bi-check-lg text-success me-2 fs-5"></i>
                    <span className="text-dark">Quality Tested</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {tab === 'reviews' && (
          <div>
            <p className="text-muted mb-0">
              Customer reviews content would appear here ({reviewCount} reviews).
            </p>
          </div>
        )}

        {tab === 'shipping' && (
          <div>
            <p className="text-muted mb-0">Shipping and returns policy content would appear here.</p>
          </div>
        )}
      </div>
    </section>
  );
}
