import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { forgotPassword } from '../../api/auth';

export default function ForgotPasswordFormCard() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const cleanEmail = email.trim();
      await forgotPassword({ email: cleanEmail });
      localStorage.setItem('fc_reset_email', cleanEmail);
      navigate('/verify-reset-code', { state: { email: cleanEmail } });
    } catch (err) {
      setError(err.message || 'Request failed.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="card border-0 shadow-lg">
      <div className="card-body p-4 p-lg-5">
        <div className="text-center mb-4">
          <div className="d-inline-flex align-items-center text-success fw-bold fs-4 mb-3">
            <i className="bi bi-cart3 me-2"></i>
            FreshCart
          </div>
          <h1 className="h4 fw-bold text-dark mb-2">Forgot Password?</h1>
          <p className="text-muted small mb-0">No worries, we&apos;ll send you a reset code.</p>
        </div>

        {/* Stepper */}
        <div className="d-flex align-items-center justify-content-between gap-1 gap-sm-2 mb-4 px-1">
          <div
            className="rounded-circle bg-success text-white d-flex align-items-center justify-content-center flex-shrink-0"
            style={{ width: "44px", height: "44px" }}
            aria-hidden="true"
          >
            <i className="bi bi-envelope-fill"></i>
          </div>

          <div className="flex-grow-1 border-top border-secondary opacity-25"></div>

          <div
            className="rounded-circle bg-light border d-flex align-items-center justify-content-center text-secondary flex-shrink-0"
            style={{ width: "44px", height: "44px" }}
            aria-hidden="true"
          >
            <i className="bi bi-key-fill"></i>
          </div>

          <div className="flex-grow-1 border-top border-secondary opacity-25"></div>

          <div
            className="rounded-circle bg-light border d-flex align-items-center justify-content-center text-secondary flex-shrink-0"
            style={{ width: "44px", height: "44px" }}
            aria-hidden="true"
          >
            <i className="bi bi-lock-fill"></i>
          </div>
        </div>

        {error && (
          <div className="alert alert-danger small py-2 mb-3" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="fp-email" className="form-label small fw-semibold text-dark">
              Email Address
            </label>
            <div className="input-group">
              <span className="input-group-text bg-white border-end-0 rounded-start-pill ps-3">
                <i className="bi bi-envelope text-muted"></i>
              </span>
              <input
                id="fp-email"
                type="email"
                className="form-control border-start-0 rounded-end-pill"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
              />
            </div>
          </div>

          <button
            type="submit"
            className="btn btn-success w-100 py-3 fw-semibold rounded-3 mb-4"
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                Sending…
              </>
            ) : (
              'Send Reset Code'
            )}
          </button>

          <div className="mb-4">
            <Link
              to="/login"
              className="text-success fw-semibold text-decoration-none small d-inline-flex align-items-center"
            >
              <i className="bi bi-arrow-left me-2"></i>
              Back to Sign In
            </Link>
          </div>

          <p className="text-center text-muted small mb-0">
            Remember your password?{' '}
            <Link to="/login" className="text-success fw-semibold text-decoration-none">
              Sign In
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
} 