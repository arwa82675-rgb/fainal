import React, { useMemo, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { forgotPassword, verifyResetCode } from '../../api/auth';

export default function VerifyResetCodeFormCard() {
  const navigate = useNavigate();
  const location = useLocation();
  const [resetCode, setResetCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [error, setError] = useState('');

  const email = useMemo(() => {
    const fromState = location.state?.email;
    if (typeof fromState === 'string' && fromState.trim()) return fromState.trim();
    const fromStorage = localStorage.getItem('fc_reset_email');
    return typeof fromStorage === 'string' ? fromStorage.trim() : '';
  }, [location.state]);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await verifyResetCode({ resetCode: resetCode.trim() });
      navigate('/reset-password', { state: { email } });
    } catch (err) {
      setError(err.message || 'Verification failed.');
    } finally {
      setLoading(false);
    }
  }

  async function handleResend() {
    if (!email) return;
    setError('');
    setResending(true);
    try {
      await forgotPassword({ email });
    } catch (err) {
      setError(err.message || 'Resend failed.');
    } finally {
      setResending(false);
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
          <h1 className="h4 fw-bold text-dark mb-2">Check Your Email</h1>
          <p className="text-muted small mb-0">
            Enter the 6-digit code sent to {email || 'your email'}
          </p>
        </div>

        <div className="d-flex align-items-center justify-content-center gap-2 mb-4">
          <div className="rounded-circle bg-success text-white d-flex align-items-center justify-content-center flex-shrink-0 p-2" aria-hidden="true">
            <i className="bi bi-check-lg"></i>
          </div>
          <div className="border-top border-success opacity-75 flex-grow-1 w-25"></div>
          <div className="rounded-circle bg-success text-white d-flex align-items-center justify-content-center flex-shrink-0 p-2" aria-hidden="true">
            <i className="bi bi-send-fill"></i>
          </div>
          <div className="border-top border-secondary opacity-25 flex-grow-1 w-25"></div>
          <div className="rounded-circle bg-light border d-flex align-items-center justify-content-center text-secondary flex-shrink-0 p-2" aria-hidden="true">
            <i className="bi bi-lock-fill"></i>
          </div>
        </div>

        {error && (
          <div className="alert alert-danger small py-2 mb-3" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-2">
            <label htmlFor="fp-code" className="form-label small fw-semibold text-dark">
              Verification Code
            </label>
            <input
              id="fp-code"
              type="text"
              className="form-control text-center"
              placeholder="• • • • • •"
              value={resetCode}
              onChange={(e) => setResetCode(e.target.value)}
              required
              inputMode="numeric"
              autoComplete="one-time-code"
            />
          </div>

          <div className="d-flex align-items-center justify-content-center gap-1 small text-muted mb-3">
            <span>Didn&apos;t receive the code?</span>
            <button
              type="button"
              className="btn btn-link p-0 text-success fw-semibold text-decoration-none"
              onClick={handleResend}
              disabled={resending || !email}
            >
              {resending ? 'Resending...' : 'Resend Code'}
            </button>
          </div>

          <button type="submit" className="btn btn-success w-100 py-3 fw-semibold rounded-3 mb-3" disabled={loading}>
            {loading ? (
              <>
                <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                Verifying...
              </>
            ) : (
              'Verify Code'
            )}
          </button>

          <div className="text-center">
            <Link to="/forgot-password" className="text-muted fw-semibold text-decoration-none small d-inline-flex align-items-center">
              <i className="bi bi-arrow-left me-2"></i>
              Change email address
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
