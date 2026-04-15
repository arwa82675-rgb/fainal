import React from 'react';

export default function SignUpWelcome() {
  return (
    <div className="pe-lg-4">
      <h1 className="h2 fw-bold text-dark mb-3">
        Welcome to <span className="text-success">FreshCart</span>
      </h1>
      <p className="text-muted mb-4 lh-lg">
        Join thousands of happy customers who enjoy fresh groceries delivered right to your doorstep.
      </p>

      <div className="d-flex gap-3 mb-4">
        <div className="flex-shrink-0">
          <div className="rounded-circle bg-success bg-opacity-10 d-flex align-items-center justify-content-center text-success px-3 py-3">
            <i className="bi bi-award fs-5"></i>
          </div>
        </div>
        <div>
          <h2 className="h6 fw-bold text-dark mb-1">Premium Quality</h2>
          <p className="text-muted small mb-0 lh-lg">Premium quality products sourced from trusted suppliers.</p>
        </div>
      </div>

      <div className="d-flex gap-3 mb-4">
        <div className="flex-shrink-0">
          <div className="rounded-circle bg-success bg-opacity-10 d-flex align-items-center justify-content-center text-success px-3 py-3">
            <i className="bi bi-truck fs-5"></i>
          </div>
        </div>
        <div>
          <h2 className="h6 fw-bold text-dark mb-1">Fast Delivery</h2>
          <p className="text-muted small mb-0 lh-lg">Same-day delivery available in most areas.</p>
        </div>
      </div>

      <div className="d-flex gap-3 mb-5">
        <div className="flex-shrink-0">
          <div className="rounded-circle bg-success bg-opacity-10 d-flex align-items-center justify-content-center text-success px-3 py-3">
            <i className="bi bi-shield-check fs-5"></i>
          </div>
        </div>
        <div>
          <h2 className="h6 fw-bold text-dark mb-1">Secure Shopping</h2>
          <p className="text-muted small mb-0 lh-lg">Your data and payments are completely secure.</p>
        </div>
      </div>

      <div className="card border shadow-sm">
        <div className="card-body p-3 p-md-4">
          <div className="d-flex align-items-start gap-3">
            <img
              src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=96&q=80"
              alt=""
              className="rounded-circle flex-shrink-0"
              width="48"
              height="48"
            />
            <div>
              <div className="fw-semibold text-dark small mb-1">Sarah Johnson</div>
              <div className="text-warning small mb-2">
                <i className="bi bi-star-fill"></i>
                <i className="bi bi-star-fill"></i>
                <i className="bi bi-star-fill"></i>
                <i className="bi bi-star-fill"></i>
                <i className="bi bi-star-fill"></i>
              </div>
              <p className="text-muted small mb-0 lh-lg fst-italic">
                &ldquo;FreshCart has transformed my shopping experience. The quality of the products is outstanding,
                and the delivery is always on time. Highly recommend!&rdquo;
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
