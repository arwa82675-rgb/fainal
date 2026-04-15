import React from 'react';
import { useNavigate } from 'react-router-dom';
import { addToCart, useCart } from '../../cart/store';

function stars(rating) {
  const r = Number(rating) || 0;
  const full = Math.max(0, Math.min(5, Math.round(r)));
  return Array.from({ length: 5 }, (_, i) => i < full);
}

export default function ProductGridCard({ product }) {
  const navigate = useNavigate();
  const { has } = useCart();
  const hasDiscount =
    product.priceAfterDiscount != null && Number(product.priceAfterDiscount) < Number(product.price);
  const price = hasDiscount ? product.priceAfterDiscount : product.price;
  const ratingStars = stars(product.ratingsAverage);

  return (
    <div className="col">
      <article className="card h-100 border-0 shadow-sm">
        <div className="position-relative p-2">
          <img src={product.imageCover} alt={product.title} className="img-fluid w-100 rounded-2" />
          {hasDiscount ? (
            <span className="badge text-bg-danger position-absolute top-0 start-0 m-2">Sale</span>
          ) : null}
          <div className="position-absolute top-0 end-0 m-2 d-flex flex-column gap-1">
            <button type="button" className="btn btn-light btn-sm rounded-circle border">
              <i className="bi bi-heart"></i>
            </button>
            <button type="button" className="btn btn-light btn-sm rounded-circle border">
              <i className="bi bi-arrow-left-right"></i>
            </button>
            <button
              type="button"
              className="btn btn-light btn-sm rounded-circle border"
              onClick={() => navigate('/product', { state: { product } })}
            >
              <i className="bi bi-eye"></i>
            </button>
          </div>
        </div>

        <div className="card-body d-flex flex-column pt-2">
          <div className="small text-success fw-semibold mb-1">{product.category?.name || 'Products'}</div>
          <h3 className="h6 fw-semibold text-dark mb-2">{product.title}</h3>
          <div className="small text-warning mb-2">
            {ratingStars.map((on, idx) => (
              <i key={idx} className={`bi ${on ? 'bi-star-fill' : 'bi-star'} me-1`}></i>
            ))}
            <span className="text-muted ms-1">{Number(product.ratingsAverage || 0).toFixed(1)}</span>
          </div>
          <div className="d-flex align-items-center justify-content-between mt-auto">
            <div className="fw-bold text-success">
              {price} EGP
              {hasDiscount ? (
                <span className="small fw-normal text-muted text-decoration-line-through ms-2">{product.price} EGP</span>
              ) : null}
            </div>
            <button
              type="button"
              className="btn btn-success btn-sm rounded-circle"
              onClick={() => addToCart(product, 1)}
              aria-label={has(product.id) ? 'Already in cart' : 'Add to cart'}
            >
              <i className={`bi ${has(product.id) ? 'bi-check-lg' : 'bi-plus-lg'}`}></i>
            </button>
          </div>
        </div>
      </article>
    </div>
  );
}

