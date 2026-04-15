import React from 'react';
import { Link } from 'react-router-dom';
import { clearSession, useSession } from '../auth/session';

export default function TopBar() {
  const { user } = useSession();

  return (
    <div className="bg-light border-bottom py-1">
      <div className="container d-flex justify-content-between align-items-center flex-wrap gap-2">
        <div className="d-flex gap-3 small flex-wrap">
          <span className="d-flex align-items-center">
            <i className="bi bi-truck text-success me-2"></i>
            Free Shipping on Orders 500 EGP
          </span>
          <span className="d-flex align-items-center">
            <i className="bi bi-box-seam text-success me-2"></i>
            New Arrivals Daily
          </span>
        </div>
        <div className="d-flex gap-3 small align-items-center flex-wrap">
          <span className="d-flex align-items-center text-muted">
            <i className="bi bi-telephone text-dark me-2"></i>
            +1 (800) 123-4567
          </span>
          <span className="d-flex align-items-center text-muted me-2">
            <i className="bi bi-envelope text-dark me-2"></i>
            support@freshcart.com
          </span>
          <div className="vr d-none d-sm-block mx-1"></div>
          {user?.name ? (
            <>
              <span className="d-flex align-items-center text-dark fw-semibold">
                <i className="bi bi-person-circle me-2"></i>
                {user.name}
              </span>
              <button
                type="button"
                className="btn btn-link btn-sm text-decoration-none text-secondary p-0"
                onClick={clearSession}
              >
                Sign Out
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-decoration-none text-dark d-flex align-items-center me-2">
                <i className="bi bi-person me-2"></i>
                Sign In
              </Link>
              <Link to="/signup" className="text-decoration-none text-dark d-flex align-items-center">
                <i className="bi bi-person-plus me-2"></i>
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
