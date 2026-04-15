import React from 'react';
import { Link } from 'react-router-dom';

export default function ProductDetailsBreadcrumbs({ product }) {
  const title = product?.title ?? 'Woman Shawl';
  const category = product?.category?.name ?? "Women's Fashion";
  const mid = product?.subcategory?.name ?? "Women's Clothing";

  return (
    <div className="bg-white border-bottom py-3">
      <div className="container">
        <nav aria-label="breadcrumb">
          <ol className="breadcrumb mb-0 small">
            <li className="breadcrumb-item">
              <Link to="/" className="text-decoration-none text-muted">
                Home
              </Link>
            </li>
            <li className="breadcrumb-item text-muted">{category}</li>
            <li className="breadcrumb-item text-muted">{mid}</li>
            <li className="breadcrumb-item active text-dark" aria-current="page">
              {title}
            </li>
          </ol>
        </nav>
      </div>
    </div>
  );
}
