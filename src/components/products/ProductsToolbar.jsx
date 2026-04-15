import React from 'react';

export default function ProductsToolbar({ count }) {
  return (
    <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 py-3">
      <div className="small text-muted">
        Showing <span className="fw-semibold text-dark">{count}</span> products
      </div>
      <div className="d-flex align-items-center gap-2">
        <label htmlFor="products-sort" className="small text-muted mb-0">
          Sort by:
        </label>
        <select id="products-sort" className="form-select form-select-sm">
          <option>Featured</option>
        </select>
      </div>
    </div>
  );
}

