import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { signup } from '../../api/auth';
import { setSession } from '../../auth/session';

function passwordStrengthLabel(score) {
  if (score <= 0) return { label: '', bar: '', widthClass: '' };
  if (score === 1) return { label: 'Weak', bar: 'bg-danger', widthClass: 'w-25' };
  if (score === 2) return { label: 'Fair', bar: 'bg-warning', widthClass: 'w-50' };
  if (score === 3) return { label: 'Good', bar: 'bg-info', widthClass: 'w-75' };
  return { label: 'Strong', bar: 'bg-success', widthClass: 'w-100' };
}

function computePasswordScore(pw) {
  if (!pw) return 0;
  if (pw.length < 8) return 1;
  let s = 1;
  if (/\d/.test(pw)) s += 1;
  if (/[^A-Za-z0-9]/.test(pw)) s += 1;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) s += 1;
  return Math.min(4, s);
}

export default function SignUpFormCard() {
  const navigate = useNavigate();
  const [name, setName] = useState('Ali');
  const [email, setEmail] = useState('ali@example.com');
  const [password, setPassword] = useState('');
  const [rePassword, setRePassword] = useState('');
  const [phone, setPhone] = useState('+1 234 567 8900');
  const [agree, setAgree] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const score = useMemo(() => computePasswordScore(password), [password]);
  const strength = passwordStrengthLabel(score);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    if (!agree) {
      setError('Please agree to the Terms of Service and Privacy Policy.');
      return;
    }
    if (password !== rePassword) {
      setError('Passwords do not match.');
      return;
    }
    setLoading(true);
    try {
      const data = await signup({
        name: name.trim(),
        email: email.trim(),
        password,
        rePassword,
        phone: phone.replace(/\s/g, ''),
      });
      if (data.token) setSession({ token: data.token, name: name.trim(), email: email.trim() });
      navigate('/');
    } catch (err) {
      setError(err.message || 'Signup failed.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="card border shadow-sm">
      <div className="card-body p-4 p-lg-5">
        <h2 className="h4 fw-bold text-dark mb-2">Create Your Account</h2>
        <p className="text-muted small mb-4">Start your fresh journey with us today</p>

        <div className="row g-2 mb-4">
          <div className="col-6">
            <button type="button" className="btn btn-outline-secondary w-100 py-2 d-flex align-items-center justify-content-center gap-2">
              <i className="bi bi-google text-danger"></i>
              <span>Google</span>
            </button>
          </div>
          <div className="col-6">
            <button type="button" className="btn btn-outline-secondary w-100 py-2 d-flex align-items-center justify-content-center gap-2">
              <i className="bi bi-facebook text-primary"></i>
              <span>Facebook</span>
            </button>
          </div>
        </div>

        <div className="d-flex align-items-center gap-3 mb-4">
          <hr className="flex-grow-1 opacity-25" />
          <span className="text-muted small text-uppercase">or</span>
          <hr className="flex-grow-1 opacity-25" />
        </div>

        {error && (
          <div className="alert alert-danger small py-2 mb-3" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <div className="mb-3">
            <label htmlFor="su-name" className="form-label small fw-semibold text-dark">
              Name<span className="text-danger">*</span>
            </label>
            <input
              id="su-name"
              type="text"
              className="form-control"
              placeholder="Ali"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              autoComplete="name"
            />
          </div>

          <div className="mb-3">
            <label htmlFor="su-email" className="form-label small fw-semibold text-dark">
              Email<span className="text-danger">*</span>
            </label>
            <input
              id="su-email"
              type="email"
              className="form-control"
              placeholder="ali@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
            />
          </div>

          <div className="mb-3">
            <label htmlFor="su-password" className="form-label small fw-semibold text-dark">
              Password<span className="text-danger">*</span>
            </label>
            <input
              id="su-password"
              type="password"
              className="form-control"
              placeholder="create a strong password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="new-password"
              minLength={8}
            />
            {password && (
              <>
                <div className="d-flex justify-content-between align-items-center mt-2 mb-1">
                  <span className="small text-muted">{strength.label}</span>
                </div>
                <div className="progress rounded-pill">
                  <div
                    className={`progress-bar rounded-pill ${strength.bar} ${strength.widthClass}`}
                    role="progressbar"
                    aria-valuenow={score}
                    aria-valuemin="0"
                    aria-valuemax="4"
                  ></div>
                </div>
              </>
            )}
            <p className="form-text small text-muted mb-0 mt-2">
              Must be at least 8 characters with numbers and symbols
            </p>
          </div>

          <div className="mb-3">
            <label htmlFor="su-repassword" className="form-label small fw-semibold text-dark">
              Confirm Password<span className="text-danger">*</span>
            </label>
            <input
              id="su-repassword"
              type="password"
              className="form-control"
              placeholder="confirm your password"
              value={rePassword}
              onChange={(e) => setRePassword(e.target.value)}
              required
              autoComplete="new-password"
            />
          </div>

          <div className="mb-4">
            <label htmlFor="su-phone" className="form-label small fw-semibold text-dark">
              Phone Number<span className="text-danger">*</span>
            </label>
            <input
              id="su-phone"
              type="tel"
              className="form-control"
              placeholder="+1 234 567 8900"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
              autoComplete="tel"
            />
          </div>

          <div className="form-check mb-4">
            <input
              id="su-terms"
              type="checkbox"
              className="form-check-input border-secondary"
              checked={agree}
              onChange={(e) => setAgree(e.target.checked)}
            />
            <label htmlFor="su-terms" className="form-check-label small text-muted">
              I agree to the{' '}
              <a href="#" className="text-success text-decoration-none">
                Terms of Service
              </a>{' '}
              and{' '}
              <a href="#" className="text-success text-decoration-none">
                Privacy Policy
              </a>
            </label>
          </div>

          <button type="submit" className="btn btn-success w-100 py-3 fw-semibold mb-3" disabled={loading}>
            {loading ? (
              <>
                <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                Creating…
              </>
            ) : (
              <>
                <i className="bi bi-person-plus me-2"></i>
                Create My Account
              </>
            )}
          </button>

          <p className="text-center text-muted small mb-0">
            Already have an account?{' '}
            <Link to="/login" className="text-success fw-semibold text-decoration-none">
              Sign In
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
