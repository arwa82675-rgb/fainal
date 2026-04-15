import React, { useMemo, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { resetPassword } from '../../api/auth';

export default function ResetPasswordFormCard() {
  const navigate = useNavigate();
  const location = useLocation();
  const [newPassword, setNewPassword] = useState('');
  const [loading, setLoading] = useState(false);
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
      await resetPassword({ email, newPassword });
      localStorage.removeItem('fc_reset_email');
      navigate('/login');
    } catch (err) {
      setError(err.message || 'Password reset failed.');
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
          <h1 className="h4 fw-bold text-dark mb-2">Reset Password</h1>
          <p className="text-muted small mb-0">Set a new password for your account.</p>
        </div>

        <div className="d-flex align-items-center justify-content-center gap-2 mb-4">
          <div className="rounded-circle bg-success text-white d-flex align-items-center justify-content-center flex-shrink-0 p-2" aria-hidden="true">
            <i className="bi bi-check-lg"></i>
          </div>
          <div className="border-top border-success opacity-75 flex-grow-1 w-25"></div>
          <div className="rounded-circle bg-success text-white d-flex align-items-center justify-content-center flex-shrink-0 p-2" aria-hidden="true">
            <i className="bi bi-check-lg"></i>
          </div>
          <div className="border-top border-success opacity-75 flex-grow-1 w-25"></div>
          <div className="rounded-circle bg-success text-white d-flex align-items-center justify-content-center flex-shrink-0 p-2" aria-hidden="true">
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
            <label htmlFor="fp-newpass" className="form-label small fw-semibold text-dark">
              New Password
            </label>
            <div className="input-group">
              <span className="input-group-text bg-white border-end-0 rounded-start-pill ps-3">
                <i className="bi bi-lock text-muted"></i>
              </span>
              <input
                id="fp-newpass"
                type="password"
                className="form-control border-start-0 rounded-end-pill"
                placeholder="Enter new password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
                autoComplete="new-password"
                disabled={!email}
              />
            </div>
          </div>

          <button type="submit" className="btn btn-success w-100 py-3 fw-semibold rounded-3 mb-3" disabled={loading || !email}>
            {loading ? (
              <>
                <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                Saving...
              </>
            ) : (
              'Reset Password'
            )}
          </button>

          <div className="text-center">
            <Link to="/login" className="text-muted fw-semibold text-decoration-none small d-inline-flex align-items-center">
              <i className="bi bi-arrow-left me-2"></i>
              Back to Sign In
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}

