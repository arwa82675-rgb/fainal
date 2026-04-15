import React from 'react';
import { Link } from 'react-router-dom';
import TopBar from '../components/TopBar';
import Navbar from '../components/Navbar';
import SignUpFeaturesBanner from '../components/signUp/SignUpFeaturesBanner';
import ProductDetailsSiteFooter from '../components/productDetails/ProductDetailsSiteFooter';
import { clearCart, decCart, incCart, removeFromCart, useCart } from '../cart/store';

function formatPrice(p) {
  const n = Number(p);
  if (!Number.isFinite(n)) return '';
  return n.toLocaleString('en-US');
}

export default function CartPage() {
  const { items, totalItems, subtotal } = useCart();

  return (
    <div className="min-vh-100 d-flex flex-column bg-white">
      <TopBar />
      <Navbar />

      <main className="flex-grow-1 bg-white">
        <div className="container py-4 py-lg-5">
          <div className="small text-muted mb-3">Home / Shopping Cart</div>

          <div className="d-flex align-items-start gap-3 mb-4">
            <span className="rounded-3 bg-success bg-opacity-10 text-success d-inline-flex align-items-center justify-content-center p-2">
              <i className="bi bi-cart3"></i>
            </span>
            <div>
              <div className="h5 fw-bold mb-1">Shopping Cart</div>
              <div className="small text-muted">
                You have <span className="text-success fw-semibold">{totalItems}</span> items in your cart
              </div>
            </div>
          </div>

          <div className="row g-4">
            <div className="col-lg-8">
              <div className="d-flex flex-column gap-3">
                {items.map((p) => {
                  const id = p?.id || p?._id;
                  const title = p?.title || p?.name || 'Product';
                  const category = p?.category?.name || '';
                  const qty = Number(p?.quantity) || 1;
                  const unitPrice = Number(p?.priceAfterDiscount ?? p?.price) || 0;
                  const rowTotal = unitPrice * qty;
                  return (
                    <div key={id} className="border rounded-4 p-3 p-lg-4 shadow-sm">
                      <div className="d-flex align-items-start justify-content-between gap-3">
                        <div className="d-flex align-items-start gap-3">
                          {p?.imageCover ? (
                            <img
                              src={p.imageCover}
                              alt=""
                              width="72"
                              height="72"
                              className="rounded-3 border bg-light object-fit-cover flex-shrink-0"
                              loading="lazy"
                            />
                          ) : (
                            <span className="rounded-3 border bg-light d-inline-flex align-items-center justify-content-center p-4 flex-shrink-0">
                              <i className="bi bi-image text-muted"></i>
                            </span>
                          )}
                          <div className="overflow-hidden">
                            <div className="fw-semibold text-dark">{title}</div>
                            <div className="small text-success">{category}</div>
                            <div className="small text-muted">SKU: {String(id).slice(-6).toUpperCase()}</div>

                            <div className="mt-2">
                              <span className="fw-bold text-success">{formatPrice(unitPrice)} EGP</span>{' '}
                              <span className="small text-muted">per unit</span>
                            </div>
                          </div>
                        </div>

                        <button
                          type="button"
                          className="btn btn-outline-danger btn-sm rounded-3"
                          aria-label="Remove"
                          onClick={() => removeFromCart(id)}
                        >
                          <i className="bi bi-trash"></i>
                        </button>
                      </div>

                      <div className="d-flex align-items-center justify-content-between mt-3 flex-wrap gap-3">
                        <span className="badge rounded-pill bg-success bg-opacity-10 text-success fw-semibold px-3 py-2">
                          <span className="me-1">●</span>In Stock
                        </span>

                        <div className="d-flex align-items-center gap-2">
                          <div className="btn-group" role="group" aria-label="Quantity">
                            <button type="button" className="btn btn-outline-secondary btn-sm" onClick={() => decCart(id)}>
                              −
                            </button>
                            <button type="button" className="btn btn-light btn-sm border">
                              {qty}
                            </button>
                            <button type="button" className="btn btn-success btn-sm" onClick={() => incCart(id)}>
                              +
                            </button>
                          </div>
                        </div>

                        <div className="text-end ms-auto">
                          <div className="small text-muted mb-1">Total</div>
                          <div className="fw-bold text-dark">{formatPrice(rowTotal)} EGP</div>
                        </div>
                      </div>
                    </div>
                  );
                })}

                {items.length === 0 ? (
                  <div className="border rounded-4 p-5 text-center text-muted">
                    Your cart is empty.
                  </div>
                ) : null}
              </div>

              <div className="d-flex align-items-center justify-content-between mt-4 small">
                <Link to="/products" className="text-success text-decoration-none d-inline-flex align-items-center">
                  <i className="bi bi-arrow-left me-2"></i>
                  Continue Shopping
                </Link>
                {items.length ? (
                  <button type="button" className="btn btn-link text-muted text-decoration-none p-0" onClick={clearCart}>
                    <i className="bi bi-trash me-2"></i>
                    Clear all items
                  </button>
                ) : (
                  <span></span>
                )}
              </div>
            </div>

            <div className="col-lg-4">
              <div className="border rounded-4 overflow-hidden shadow-sm">
                <div className="bg-success text-white p-3">
                  <div className="d-flex align-items-center gap-2 fw-semibold">
                    <i className="bi bi-lock"></i>
                    Order Summary
                  </div>
                  <div className="small text-white text-opacity-75">{totalItems} items in your cart</div>
                </div>

                <div className="p-3 p-lg-4">
                  <div className="bg-light rounded-3 p-3 mb-3 d-flex align-items-start gap-3">
                    <span className="rounded-3 bg-success bg-opacity-10 text-success d-inline-flex align-items-center justify-content-center p-2">
                      <i className="bi bi-truck"></i>
                    </span>
                    <div>
                      <div className="fw-semibold text-dark small">Free Shipping!</div>
                      <div className="small text-success">You qualify for free delivery</div>
                    </div>
                  </div>

                  <div className="d-flex justify-content-between small text-muted mb-2">
                    <span>Subtotal</span>
                    <span className="text-dark">{formatPrice(subtotal)} EGP</span>
                  </div>
                  <div className="d-flex justify-content-between small text-muted mb-2">
                    <span>Shipping</span>
                    <span className="text-success fw-semibold">FREE</span>
                  </div>
                  <hr className="my-3" />
                  <div className="d-flex justify-content-between align-items-end mb-3">
                    <span className="small text-muted">Total</span>
                    <span className="h5 fw-bold text-dark mb-0">{formatPrice(subtotal)} EGP</span>
                  </div>

                  <button type="button" className="btn btn-link w-100 text-muted text-decoration-none small mb-3">
                    <i className="bi bi-ticket-perforated me-2"></i>
                    Apply Promo Code
                  </button>

                  <Link to="/checkout" className="btn btn-success w-100 py-2 fw-semibold rounded-3 mb-3">
                    <i className="bi bi-shield-lock me-2"></i>
                    Secure Checkout
                  </Link>

                  <div className="d-flex justify-content-center gap-3 small text-muted mb-3">
                    <span className="d-inline-flex align-items-center gap-2">
                      <i className="bi bi-shield-check text-success"></i>
                      Secure Payment
                    </span>
                    <span className="d-inline-flex align-items-center gap-2">
                      <i className="bi bi-lightning-charge text-primary"></i>
                      Fast Delivery
                    </span>
                  </div>

                  <div className="text-center">
                    <Link to="/products" className="small text-success text-decoration-none d-inline-flex align-items-center">
                      <i className="bi bi-arrow-left me-2"></i>
                      Continue Shopping
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <SignUpFeaturesBanner />
      <ProductDetailsSiteFooter />
    </div>
  );
}

