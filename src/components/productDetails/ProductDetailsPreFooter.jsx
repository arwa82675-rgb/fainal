import React from 'react';

export default function ProductDetailsPreFooter() {
  return (
    <section className="py-5 bg-success-subtle border-top">
      <div className="container">
        <div className="row row-cols-1 row-cols-sm-2 row-cols-md-4 g-4 text-center text-md-start">
          <div className="col">
            <div className="d-flex flex-column flex-md-row align-items-md-center justify-content-md-start gap-3">
              <i className="bi bi-truck text-success fs-2"></i>
              <div>
                <div className="fw-bold text-dark">Free Shipping</div>
                <div className="text-muted small">On orders over 500 EGP</div>
              </div>
            </div>
          </div>
          <div className="col">
            <div className="d-flex flex-column flex-md-row align-items-md-center justify-content-md-start gap-3">
              <i className="bi bi-arrow-return-left text-success fs-2"></i>
              <div>
                <div className="fw-bold text-dark">Easy Returns</div>
                <div className="text-muted small">14-day return policy</div>
              </div>
            </div>
          </div>
          <div className="col">
            <div className="d-flex flex-column flex-md-row align-items-md-center justify-content-md-start gap-3">
              <i className="bi bi-shield-check text-success fs-2"></i>
              <div>
                <div className="fw-bold text-dark">Secure Payment</div>
                <div className="text-muted small">100% secure checkout</div>
              </div>
            </div>
          </div>
          <div className="col">
            <div className="d-flex flex-column flex-md-row align-items-md-center justify-content-md-start gap-3">
              <i className="bi bi-headset text-success fs-2"></i>
              <div>
                <div className="fw-bold text-dark">24/7 Support</div>
                <div className="text-muted small">Contact us anytime</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
