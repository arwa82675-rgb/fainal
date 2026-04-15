import React from 'react';

export default function BrandProductsFiltersRow({ brandName }) {
  return (
    <section className="bg-light border-bottom">
      <div className="container py-3">
        <div className="d-flex flex-wrap align-items-center gap-3">
          <div className="small text-muted d-flex align-items-center gap-2">
            <i className="bi bi-funnel"></i>
            <span className="fw-semibold text-dark">Active Filters</span>
          </div>

          <span className="badge rounded-pill bg-white text-dark border d-inline-flex align-items-center gap-2 px-3 py-2">
            <span className="text-success">●</span>
            {brandName}
            <i className="bi bi-x-lg text-muted"></i>
          </span>

          <button type="button" className="btn btn-link p-0 small text-decoration-none">
            Clean all
          </button>
        </div>
      </div>
    </section>
  );
}

