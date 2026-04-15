import React from 'react';

export default function ProductsHeroBanner() {
  return (
    <section className="bg-success bg-gradient py-4 border-bottom">
      <div className="container">
        <div className="d-flex align-items-center gap-3 text-white">
        <span className="rounded-circle bg-white bg-opacity-25 d-inline-flex align-items-center justify-content-center"
      style={{ width: "40px", height: "40px" }}>
         <i className="bi bi-grid-3x3-gap-fill"></i>
            </span>
          <div>
            <h1 className="h4 fw-bold mb-1">All Products</h1>
            <p className="small mb-0 text-white text-opacity-75">Home / products / all products</p>
          </div>
        </div>
      </div>
    </section>
  );
}

