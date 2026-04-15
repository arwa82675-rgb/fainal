import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { signin } from '../../api/auth';
import { setSession } from '../../auth/session';

export default function LoginFormCard() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [keepSignedIn, setKeepSignedIn] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const data = await signin({
        email: email.trim(),
        password,
      });
      if (data.token) setSession({ token: data.token, email: email.trim() });
      if (keepSignedIn && email.trim()) {
        localStorage.setItem('fc_remember_email', email.trim());
      } else {
        localStorage.removeItem('fc_remember_email');
      }
      navigate('/');
    } catch (err) {
      setError(err.message || 'Sign in failed.');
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
          <h1 className="h3 fw-bold text-dark mb-2">Welcome Back!</h1>
          <p className="text-muted small mb-0">Sign in to continue your fresh shopping experience</p>
        </div>

        <div className="d-grid gap-2 mb-4">
          <button type="button" className="btn btn-outline-secondary py-2 d-flex align-items-center justify-content-center gap-2">
            <i className="bi bi-google text-danger"></i>
            <span>Continue with Google</span>
          </button>
          <button type="button" className="btn btn-outline-secondary py-2 d-flex align-items-center justify-content-center gap-2">
            <i className="bi bi-facebook text-primary"></i>
            <span>Continue with Facebook</span>
          </button>
        </div>

        <div className="d-flex align-items-center gap-2 mb-4">
          <hr className="flex-grow-1 opacity-25 m-0" />
          <span className="text-muted text-uppercase small text-nowrap">or continue with email</span>
          <hr className="flex-grow-1 opacity-25 m-0" />
        </div>

        {error && (
          <div className="alert alert-danger small py-2 mb-3" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="login-email" className="form-label small fw-semibold text-dark">
              Email Address
            </label>
            <div className="input-group">
              <span className="input-group-text bg-white border-end-0 rounded-start-pill ps-3">
                <i className="bi bi-envelope text-muted"></i>
              </span>
              <input
                id="login-email"
                type="email"
                className="form-control border-start-0 rounded-end-pill"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
              />
            </div>
          </div>

          <div className="mb-3">
            <div className="d-flex justify-content-between align-items-center mb-2">
              <label htmlFor="login-password" className="form-label small fw-semibold text-dark mb-0">
                Password
              </label>
              <Link to="/forgot-password" className="small text-success text-decoration-none fw-semibold">
                Forgot Password?
              </Link>
            </div>
            <div className="input-group">
              <span className="input-group-text bg-white border-end-0 rounded-start-pill ps-3">
                <i className="bi bi-lock text-muted"></i>
              </span>
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                className="form-control border-start-0 border-end-0"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete="current-password"
              />
              <button
                type="button"
                className="input-group-text bg-white border-start-0 rounded-end-pill pe-3"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                <i className={`bi ${showPassword ? 'bi-eye-slash' : 'bi-eye'} text-muted`}></i>
              </button>
            </div>
          </div>

          <div className="form-check mb-4">
            <input
              id="login-remember"
              type="checkbox"
              className="form-check-input border-secondary"
              checked={keepSignedIn}
              onChange={(e) => setKeepSignedIn(e.target.checked)}
            />
            <label htmlFor="login-remember" className="form-check-label small text-dark">
              Keep me signed in
            </label>
          </div>

          <button type="submit" className="btn btn-success w-100 py-3 fw-semibold rounded-3 mb-4" disabled={loading}>
            {loading ? (
              <>
                <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                Signing in…
              </>
            ) : (
              'Sign In'
            )}
          </button>

          <p className="text-center text-muted small mb-4">
            New to FreshCart?{' '}
            <Link to="/signup" className="text-success fw-semibold text-decoration-none">
              Create an account
            </Link>
          </p>

          <div className="d-flex flex-wrap justify-content-center gap-3 gap-md-4 pt-2 border-top">
            <span className="small text-muted d-flex align-items-center gap-1">
              <i className="bi bi-shield-lock text-success"></i>
              SSL Secured
            </span>
            <span className="small text-muted d-flex align-items-center gap-1">
              <i className="bi bi-people text-success"></i>
              50K+ Users
            </span>
            <span className="small text-muted d-flex align-items-center gap-1">
              <i className="bi bi-star-fill text-warning"></i>
              4.9 Rating
            </span>
          </div>
        </form>
      </div>
    </div>
  );
}
