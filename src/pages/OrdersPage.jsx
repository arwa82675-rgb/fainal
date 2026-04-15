import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import TopBar from '../components/TopBar';
import Navbar from '../components/Navbar';
import SignUpFeaturesBanner from '../components/signUp/SignUpFeaturesBanner';
import ProductDetailsSiteFooter from '../components/productDetails/ProductDetailsSiteFooter';
import { useOrders } from '../orders/store';

export default function OrdersPage() {
  const { count } = useOrders();
  const [params] = useSearchParams();
  const success = params.get('success') === 'true';

  return (
    <div className="min-vh-100 d-flex flex-column bg-white">
      <TopBar />
      <Navbar />

      <main className="flex-grow-1 bg-white">
        <div className="container py-4 py-lg-5">
          {success ? (
            <div className="alert alert-success small mb-4" role="status">
              <i className="bi bi-check-circle-fill me-2"></i>
              Order placed successfully.
            </div>
          ) : null}

          <div className="d-flex align-items-center justify-content-center py-5">
            <div className="text-center">
              <div className="rounded-4 bg-light d-inline-flex align-items-center justify-content-center p-4 mb-3">
                <i className="bi bi-box-seam fs-3 text-secondary"></i>
              </div>
              <div className="fw-bold fs-5 text-dark mb-2">{count ? 'Your Orders' : 'No orders yet'}</div>
              <div className="text-muted small mb-4">When you place orders, they&apos;ll appear here so you can track them.</div>
              <Link to="/products" className="btn btn-success px-4 py-2 fw-semibold rounded-3">
                <i className="bi bi-bag me-2"></i>
                Start Shopping
              </Link>
            </div>
          </div>
        </div>
      </main>

      <SignUpFeaturesBanner />
      <ProductDetailsSiteFooter />
    </div>
  );
}

