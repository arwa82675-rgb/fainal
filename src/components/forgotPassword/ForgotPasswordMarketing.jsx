import React from 'react';

const PASSWORD_IMG = '/assets/password%20image.png';

export default function ForgotPasswordMarketing() {
  return (
    <div className="pe-lg-4">
      <div className="rounded-4 bg-success bg-opacity-10 p-3 p-md-4 mb-4 shadow-sm">
        <img src={PASSWORD_IMG} alt="" className="img-fluid w-100 rounded-4 d-block" />
      </div>
      <h2 className="h3 fw-bold text-dark mb-3">Reset Your Password</h2>
      <p className="text-muted mb-4 lh-lg">
        Don&apos;t worry, it happens to the best of us. We&apos;ll help you get back into your account in no time.
      </p>
      <div className="row row-cols-1 row-cols-sm-3 g-3 text-center text-sm-start">
        <div className="col">
          <div className="d-flex flex-column flex-sm-row align-items-sm-center gap-2 justify-content-center justify-content-sm-start">
            <i className="bi bi-envelope-check text-success fs-5"></i>
            <span className="small fw-semibold text-dark">Email Verification</span>
          </div>
        </div>
        <div className="col">
          <div className="d-flex flex-column flex-sm-row align-items-sm-center gap-2 justify-content-center justify-content-sm-start">
            <i className="bi bi-shield-lock text-success fs-5"></i>
            <span className="small fw-semibold text-dark">Secure Reset</span>
          </div>
        </div>
        <div className="col">
          <div className="d-flex flex-column flex-sm-row align-items-sm-center gap-2 justify-content-center justify-content-sm-start">
            <i className="bi bi-lock-fill text-success fs-5"></i>
            <span className="small fw-semibold text-dark">Encrypted</span>
          </div>
        </div>
      </div>
    </div>
  );
}
