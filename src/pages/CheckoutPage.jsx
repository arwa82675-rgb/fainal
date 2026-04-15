import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import TopBar from '../components/TopBar';
import Navbar from '../components/Navbar';
import SignUpFeaturesBanner from '../components/signUp/SignUpFeaturesBanner';
import ProductDetailsSiteFooter from '../components/productDetails/ProductDetailsSiteFooter';
import { clearCart, useCart } from '../cart/store';
import { createOrder } from '../orders/store';

function formatPrice(value) {
  const n = Number(value) || 0;
  return n.toLocaleString('en-US');
}

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { items, totalItems, subtotal } = useCart();
  const [paymentMethod, setPaymentMethod] = useState('cod');

  function handlePlaceOrder() {
    createOrder({ items, total: subtotal, paymentMethod });
    clearCart();
    navigate('/orders?success=true');
  }

  return (
    <div className="min-vh-100 d-flex flex-column bg-white">
      <TopBar />
      <Navbar />

      <main className="flex-grow-1 bg-white">
        <div className="container py-4 py-lg-5">
          <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3">
            <div className="small text-muted">Home / Cart / Checkout</div>
            <Link to="/cart" className="small text-success text-decoration-none d-inline-flex align-items-center">
              <i className="bi bi-arrow-left me-2"></i>
              Back to Cart
            </Link>
          </div>

          <div className="d-flex align-items-start gap-3 mb-4">
            <span className="rounded-3 bg-success bg-opacity-10 text-success d-inline-flex align-items-center justify-content-center p-2">
              <i className="bi bi-clipboard-check"></i>
            </span>
            <div>
              <div className="h5 fw-bold mb-1">Complete Your Order</div>
              <div className="small text-muted">Review your items and complete your purchase</div>
            </div>
          </div>

          <div className="row g-4">
            <div className="col-lg-8">
              <div className="border rounded-4 overflow-hidden mb-4">
                <div className="bg-success text-white p-3">
                  <div className="fw-semibold d-flex align-items-center gap-2">
                    <i className="bi bi-house-door"></i>
                    Shipping Address
                  </div>
                  <div className="small text-white text-opacity-75">Where should we deliver your order?</div>
                </div>

                <div className="p-3 p-lg-4">
                  <div className="alert alert-success bg-success bg-opacity-10 border-0 small mb-3" role="status">
                    <i className="bi bi-info-circle-fill me-2"></i>
                    Delivery Information
                    <div className="text-muted">Please ensure your address is accurate for smooth delivery.</div>
                  </div>

                  <div className="mb-3">
                    <label htmlFor="checkout-city" className="form-label small fw-semibold">
                      City *
                    </label>
                    <input id="checkout-city" className="form-control" placeholder="e.g. Cairo, Alexandria, Giza" required />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="checkout-street" className="form-label small fw-semibold">
                      Street Address *
                    </label>
                    <input
                      id="checkout-street"
                      className="form-control"
                      placeholder="Street name, building number, floor, apartment..."
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="checkout-phone" className="form-label small fw-semibold">
                      Phone Number *
                    </label>
                    <input id="checkout-phone" className="form-control" placeholder="01xxxxxxxxx" />
                  </div>
                </div>
              </div>

              <div className="border rounded-4 overflow-hidden">
                <div className="bg-success text-white p-3">
                  <div className="fw-semibold d-flex align-items-center gap-2">
                    <i className="bi bi-wallet2"></i>
                    Payment Method
                  </div>
                  <div className="small text-white text-opacity-75">Choose how you'd like to pay</div>
                </div>

                <div className="p-3 p-lg-4">
                  <div className="form-check border border-success rounded-3 p-3 mb-3 d-flex align-items-center justify-content-between gap-3">
                    <div>
                      <div className="fw-semibold small">Cash on Delivery</div>
                      <div className="small text-muted">Pay when your order arrives at your doorstep</div>
                    </div>
                    <input
                      className="form-check-input m-0"
                      type="radio"
                      name="paymentMethod"
                      id="payment-cod"
                      checked={paymentMethod === 'cod'}
                      onChange={() => setPaymentMethod('cod')}
                    />
                  </div>

                  <div className="form-check border rounded-3 p-3 mb-3 d-flex align-items-center justify-content-between gap-3">
                    <div>
                      <div className="fw-semibold small">Pay Online</div>
                      <div className="small text-muted">Secure payment with Credit/Debit Card via Stripe</div>
                    </div>
                    <input
                      className="form-check-input m-0"
                      type="radio"
                      name="paymentMethod"
                      id="payment-online"
                      checked={paymentMethod === 'online'}
                      onChange={() => setPaymentMethod('online')}
                    />
                  </div>

                  <div className="alert alert-success bg-success bg-opacity-10 border-0 small mb-0">
                    <i className="bi bi-shield-lock-fill me-2"></i>
                    Secure &amp; Encrypted
                    <div className="text-muted">Your payment info is protected with SSL encryption.</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="border rounded-4 overflow-hidden shadow-sm">
                <div className="bg-success text-white p-3">
                  <div className="fw-semibold d-flex align-items-center gap-2">
                    <i className="bi bi-lock"></i>
                    Order Summary
                  </div>
                  <div className="small text-white text-opacity-75">{totalItems} items</div>
                </div>
                <div className="p-3 p-lg-4">
                  <div className="d-flex flex-column gap-3 mb-3">
                    {items.slice(0, 3).map((p) => {
                      const id = p?.id || p?._id;
                      const qty = Number(p?.quantity) || 1;
                      const unit = Number(p?.priceAfterDiscount ?? p?.price) || 0;
                      return (
                        <div key={id} className="d-flex align-items-center gap-2">
                          {p?.imageCover ? (
                            <img src={p.imageCover} alt="" width="36" height="36" className="rounded-2 border object-fit-cover" />
                          ) : (
                            <span className="rounded-2 border bg-light d-inline-flex align-items-center justify-content-center p-2">
                              <i className="bi bi-image text-muted small"></i>
                            </span>
                          )}
                          <div className="flex-grow-1 overflow-hidden">
                            <div className="small fw-semibold text-truncate">{p?.title || p?.name}</div>
                            <div className="small text-muted">
                              {qty} x {formatPrice(unit)} EGP
                            </div>
                          </div>
                          <div className="small fw-semibold">{formatPrice(unit * qty)}</div>
                        </div>
                      );
                    })}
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
                    <span className="h5 fw-bold text-success mb-0">{formatPrice(subtotal)} EGP</span>
                  </div>

                  <button type="button" className="btn btn-success w-100 py-2 fw-semibold rounded-3 mb-3" onClick={handlePlaceOrder}>
                    <i className="bi bi-bag-check me-2"></i>
                    Place Order
                  </button>

                  <div className="d-flex justify-content-center gap-3 small text-muted">
                    <span className="d-inline-flex align-items-center gap-2">
                      <i className="bi bi-shield-check text-success"></i>
                      Secure
                    </span>
                    <span className="d-inline-flex align-items-center gap-2">
                      <i className="bi bi-lightning-charge text-primary"></i>
                      Fast Delivery
                    </span>
                    <span className="d-inline-flex align-items-center gap-2">
                      <i className="bi bi-arrow-repeat text-warning"></i>
                      Easy Returns
                    </span>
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

