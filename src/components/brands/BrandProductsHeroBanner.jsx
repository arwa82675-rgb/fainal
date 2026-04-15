import React from 'react';

export default function BrandProductsHeroBanner({ brandName, brandImage }) {
  return (
    <section className="bg-success bg-gradient py-4 border-bottom">
      <div className="container">
        <div className="small text-white text-opacity-75 mb-2">Home / Brands / {brandName}</div>
        <div className="d-flex align-items-center gap-3 text-white">
          <span className="rounded-3 bg-white bg-opacity-25 d-inline-flex align-items-center justify-content-center p-2">
            {brandImage ? (
              <img src={brandImage} alt="" className="rounded-2 object-fit-cover" width="36" height="36" />
            ) : (
              <i className="bi bi-tags fs-5"></i>
            )}
          </span>
          <div>
            <h1 className="h4 fw-bold mb-1">{brandName}</h1>
            <p className="small mb-0 text-white text-opacity-75">Shop {brandName} products</p>
          </div>
        </div>
      </div>
    </section>
  );
}

