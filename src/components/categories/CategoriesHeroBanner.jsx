import React from 'react';

export default function CategoriesHeroBanner() {
  return (
    <section className="bg-success bg-gradient py-4 border-bottom">
      <div className="container">
        <div className="small text-white text-opacity-75 mb-2">Home / Categories</div>
        <div className="d-flex align-items-center gap-3 text-white">
          <span className="rounded-3 bg-white bg-opacity-25 d-inline-flex align-items-center justify-content-center p-3">
            <i className="bi bi-layers fs-5"></i>
          </span>
          <div>
            <h1 className="h4 fw-bold mb-1">All Categories</h1>
            <p className="small mb-0 text-white text-opacity-75">Browse our wide range of product categories</p>
          </div>
        </div>
      </div>
    </section>
  );
}

