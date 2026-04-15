import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { buildStars, stripHtml } from './productDetailsUtils';
import { addToCart, useCart } from '../../cart/store';
import { toggleWishlist, useWishlist } from '../../wishlist/store';

const DEFAULT_PRICE = 149;
const DEFAULT_MAX_QTY = 220;

export default function ProductDetailsSummary({ product }) {
  const navigate = useNavigate();
  const { has: inCart } = useCart();
  const { has: inWishlist } = useWishlist();

  const hasDiscount =
    product &&
    product.priceAfterDiscount != null &&
    Number(product.priceAfterDiscount) < Number(product.price);

  const unitPrice = useMemo(() => {
    if (!product) return DEFAULT_PRICE;
    if (hasDiscount) return Number(product.priceAfterDiscount);
    return Number(product.price) || DEFAULT_PRICE;
  }, [product, hasDiscount]);

  const maxQty = useMemo(() => {
    if (!product) return DEFAULT_MAX_QTY;
    const q = Number(product.quantity);
    if (Number.isFinite(q) && q > 0) return Math.floor(q);
    return DEFAULT_MAX_QTY;
  }, [product]);

  const [qty, setQty] = useState(1);

  useEffect(() => {
    setQty(1);
  }, [product?.id]);

  const total = (unitPrice * qty).toFixed(2);

  const dec = () => setQty((q) => Math.max(1, q - 1));
  const inc = () => setQty((q) => Math.min(maxQty, q + 1));

  const rating = product ? Number(product.ratingsAverage) || 0 : 4.8;
  const reviewCount = product?.ratingsQuantity ?? 18;
  const starTypes = buildStars(rating);

  const title = product?.title ?? 'Woman Shawl';
  const categoryName = product?.category?.name ?? "Women's Fashion";
  const brandName =
    typeof product?.brand === 'string'
      ? product.brand
      : product?.brand?.name ?? 'DeFacto';

  const productId = product?.id || product?._id;
  const canAct = Boolean(productId);
  const isInCart = canAct ? inCart(productId) : false;
  const isInWishlist = canAct ? inWishlist(productId) : false;

  const handleAddToCart = () => {
    if (!canAct) return;
    addToCart(product, qty);
  };

  const handleBuyNow = () => {
    if (!canAct) return;
    addToCart(product, qty);
    navigate('/checkout');
  };

  const handleToggleWishlist = () => {
    if (!canAct) return;
    toggleWishlist(product);
  };
  const descriptionSnippet = useMemo(() => {
    if (product?.description) {
      const plain = stripHtml(product.description);
      return plain.slice(0, 220) + (plain.length > 220 ? '…' : '');
    }
    return "Soft woven shawl — perfect for layering. Department: Women's Clothing. Material: premium blend for comfort and warmth.";
  }, [product]);

  return (
    <div>
      <div className="d-flex flex-wrap gap-2 mb-3">
        <span className="badge rounded-pill bg-success-subtle text-success border border-success-subtle px-3 py-2 fw-semibold">
          {categoryName}
        </span>
        <span className="badge rounded-pill bg-light text-secondary border px-3 py-2 fw-semibold">{brandName}</span>
      </div>

      <h1 className="fw-bold display-6 mb-3">{title}</h1>

      <div className="d-flex align-items-center flex-wrap gap-2 mb-3 text-warning">
        <span className="text-warning" aria-hidden="true">
          {starTypes.map((type, idx) => (
            <i
              key={idx}
              className={
                type === 'full'
                  ? 'bi bi-star-fill'
                  : type === 'half'
                    ? 'bi bi-star-half'
                    : 'bi bi-star text-secondary'
              }
            />
          ))}
        </span>
        <span className="text-muted small">
          {rating.toFixed(1)} ({reviewCount} reviews)
        </span>
      </div>

      <p className="fs-3 fw-bold text-dark mb-3">
        {unitPrice} EGP
        {hasDiscount && (
          <span className="text-decoration-line-through text-muted fs-6 fw-normal ms-2">{product.price} EGP</span>
        )}
      </p>

      <div className="d-flex align-items-center mb-3">
        <i className="bi bi-circle-fill text-success me-2 small"></i>
        <span className="text-success fw-semibold small">In Stock</span>
      </div>

      <p className="text-muted small mb-4 lh-lg">{descriptionSnippet}</p>

      <div className="d-flex flex-wrap align-items-center gap-3 mb-3">
        <div className="input-group flex-shrink-0" role="group" aria-label="Quantity">
          <button className="btn btn-outline-secondary" type="button" onClick={dec} aria-label="Decrease quantity">
            −
          </button>
          <input
            type="text"
            readOnly
            className="form-control text-center fw-semibold"
            value={qty}
            aria-live="polite"
          />
          <button className="btn btn-outline-secondary" type="button" onClick={inc} aria-label="Increase quantity">
            +
          </button>
        </div>
        <span className="text-muted small">{maxQty} available</span>
      </div>

      <div className="d-flex justify-content-between align-items-center border-top border-bottom py-3 mb-4">
        <span className="fw-semibold text-dark">Total Price:</span>
        <span className="fw-bold text-success fs-5">{total} EGP</span>
      </div>

      <div className="row g-2 mb-3">
        <div className="col-12 col-md-6">
          <button
            type="button"
            className="btn btn-success btn-lg w-100 py-3 fw-semibold"
            onClick={handleAddToCart}
            disabled={!canAct}
          >
            <i className={`bi ${isInCart ? 'bi-check-lg' : 'bi-cart3'} me-2`}></i>
            {isInCart ? 'Added to Cart' : 'Add to Cart'}
          </button>
        </div>
        <div className="col-12 col-md-6">
          <button
            type="button"
            className="btn btn-dark btn-lg w-100 py-3 fw-semibold"
            onClick={handleBuyNow}
            disabled={!canAct}
          >
            <i className="bi bi-lightning-charge me-2"></i>
            Buy Now
          </button>
        </div>
      </div>

      <div className="row g-2 mb-4">
        <div className="col">
          <button
            type="button"
            className="btn btn-outline-secondary w-100 py-2 fw-semibold"
            onClick={handleToggleWishlist}
            disabled={!canAct}
          >
            <i className={`bi ${isInWishlist ? 'bi-heart-fill' : 'bi-heart'} me-2`}></i>
            {isInWishlist ? 'In Wishlist' : 'Add to Wishlist'}
          </button>
        </div>
        <div className="col-auto">
          <button type="button" className="btn btn-outline-secondary h-100 px-3" aria-label="Share">
            <i className="bi bi-share"></i>
          </button>
        </div>
      </div>

      <div className="row row-cols-1 row-cols-md-3 g-3 text-center text-md-start small">
        <div className="col">
          <div className="d-flex flex-column flex-md-row align-items-md-center gap-2">
            <i className="bi bi-truck text-success fs-4"></i>
            <div>
              <div className="fw-semibold text-dark">Free Delivery</div>
              <div className="text-muted">On eligible orders</div>
            </div>
          </div>
        </div>
        <div className="col">
          <div className="d-flex flex-column flex-md-row align-items-md-center gap-2">
            <i className="bi bi-arrow-return-left text-success fs-4"></i>
            <div>
              <div className="fw-semibold text-dark">30 Days Return</div>
              <div className="text-muted">Hassle-free policy</div>
            </div>
          </div>
        </div>
        <div className="col">
          <div className="d-flex flex-column flex-md-row align-items-md-center gap-2">
            <i className="bi bi-shield-check text-success fs-4"></i>
            <div>
              <div className="fw-semibold text-dark">Secure Payment</div>
              <div className="text-muted">Encrypted checkout</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
