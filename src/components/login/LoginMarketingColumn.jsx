import React from 'react';

const LOGIN_IMG = '/assets/login%20image.png';

export default function LoginMarketingColumn() {
  return (
    <div className="pe-lg-4">
      <div className="mb-4 rounded-4 shadow overflow-hidden bg-white">
        <img src={LOGIN_IMG} alt="" className="img-fluid w-100 d-block" />
      </div>
      <h2 className="h3 fw-bold text-dark mb-3">
        FreshCart - Your One-Stop Shop for Fresh Products
      </h2>
      <p className="text-muted mb-4 lh-lg">
        Join thousands of happy customers who trust FreshCart for their daily grocery needs
      </p>
      <div className="row row-cols-1 row-cols-sm-3 g-3 text-center text-sm-start">
        <div className="col">
          <div className="d-flex flex-column flex-sm-row align-items-sm-center gap-2 justify-content-center justify-content-sm-start">
            <i className="bi bi-truck text-success fs-5"></i>
            <span className="small fw-semibold text-dark">Free Delivery</span>
          </div>
        </div>
        <div className="col">
          <div className="d-flex flex-column flex-sm-row align-items-sm-center gap-2 justify-content-center justify-content-sm-start">
            <i className="bi bi-shield-check text-success fs-5"></i>
            <span className="small fw-semibold text-dark">Secure Payment</span>
          </div>
        </div>
        <div className="col">
          <div className="d-flex flex-column flex-sm-row align-items-sm-center gap-2 justify-content-center justify-content-sm-start">
            <i className="bi bi-headset text-success fs-5"></i>
            <span className="small fw-semibold text-dark">24/7 Support</span>
          </div>
        </div>
      </div>
    </div>
  );
}
