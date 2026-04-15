import React from 'react';
import { Link } from 'react-router-dom';

export default function ProductDetailsSiteFooter({
  copyrightNotice = '© 2026 FreshCart. All rights reserved.',
}) {
  return (
    <footer className="bg-dark text-white pt-5 pb-3">
      <div className="container">
        <div className="row g-4 g-lg-5 pb-4">
          <div className="col-lg-4 col-md-12">
            <div className="d-flex align-items-center text-success fw-bold fs-4 mb-3">
              <i className="bi bi-cart3 me-2"></i>
              FreshCart
            </div>
            <p className="text-secondary small lh-lg mb-4 pe-lg-4">
              FreshCart is your one-stop destination for quality products. From fashion to electronics, we bring you
              the best brands at competitive prices with a seamless shopping experience.
            </p>
            <div className="small text-secondary mb-3">
              <div className="mb-2">
                <i className="bi bi-telephone text-success me-2"></i>
                +1 (800) 123-4567
              </div>
              <div className="mb-2">
                <i className="bi bi-envelope text-success me-2"></i>
                support@freshcart.com
              </div>
              <div>
                <i className="bi bi-geo-alt text-success me-2"></i>
                123 Market Street, Cairo, Egypt
              </div>
            </div>
            <div className="d-flex gap-2">
              <a href="#" className="btn btn-outline-light btn-sm rounded-circle" aria-label="Facebook">
                <i className="bi bi-facebook"></i>
              </a>
              <a href="#" className="btn btn-outline-light btn-sm rounded-circle" aria-label="Twitter">
                <i className="bi bi-twitter-x"></i>
              </a>
              <a href="#" className="btn btn-outline-light btn-sm rounded-circle" aria-label="Instagram">
                <i className="bi bi-instagram"></i>
              </a>
              <a href="#" className="btn btn-outline-light btn-sm rounded-circle" aria-label="YouTube">
                <i className="bi bi-youtube"></i>
              </a>
            </div>
          </div>

          <div className="col-6 col-md-4 col-lg-2">
            <h3 className="h6 text-white fw-bold mb-3">Shop</h3>
            <ul className="list-unstyled small mb-0">
              <li className="mb-2">
                <Link to="/" className="link-light link-underline-opacity-0 link-underline-opacity-100-hover">
                  All Products
                </Link>
              </li>
              <li className="mb-2">
                <a href="#" className="link-light link-underline-opacity-0 link-underline-opacity-100-hover">
                  Categories
                </a>
              </li>
              <li className="mb-2">
                <a href="#" className="link-light link-underline-opacity-0 link-underline-opacity-100-hover">
                  Brands
                </a>
              </li>
              <li className="mb-2">
                <a href="#" className="link-light link-underline-opacity-0 link-underline-opacity-100-hover">
                  Electronics
                </a>
              </li>
              <li className="mb-2">
                <a href="#" className="link-light link-underline-opacity-0 link-underline-opacity-100-hover">
                  Offers
                </a>
              </li>
            </ul>
          </div>

          <div className="col-6 col-md-4 col-lg-2">
            <h3 className="h6 text-white fw-bold mb-3">Account</h3>
            <ul className="list-unstyled small mb-0">
              <li className="mb-2">
                <a href="#" className="link-light link-underline-opacity-0 link-underline-opacity-100-hover">
                  My Account
                </a>
              </li>
              <li className="mb-2">
                <a href="#" className="link-light link-underline-opacity-0 link-underline-opacity-100-hover">
                  Order History
                </a>
              </li>
              <li className="mb-2">
                <a href="#" className="link-light link-underline-opacity-0 link-underline-opacity-100-hover">
                  Wishlist
                </a>
              </li>
              <li className="mb-2">
                <a href="#" className="link-light link-underline-opacity-0 link-underline-opacity-100-hover">
                  Shopping Cart
                </a>
              </li>
              <li className="mb-2">
                <a href="#" className="link-light link-underline-opacity-0 link-underline-opacity-100-hover">
                  Sign In
                </a>
              </li>
            </ul>
          </div>

          <div className="col-6 col-md-4 col-lg-2">
            <h3 className="h6 text-white fw-bold mb-3">Support</h3>
            <ul className="list-unstyled small mb-0">
              <li className="mb-2">
                <a href="#" className="link-light link-underline-opacity-0 link-underline-opacity-100-hover">
                  Contact Us
                </a>
              </li>
              <li className="mb-2">
                <a href="#" className="link-light link-underline-opacity-0 link-underline-opacity-100-hover">
                  Help Center
                </a>
              </li>
              <li className="mb-2">
                <a href="#" className="link-light link-underline-opacity-0 link-underline-opacity-100-hover">
                  Shipping Info
                </a>
              </li>
              <li className="mb-2">
                <a href="#" className="link-light link-underline-opacity-0 link-underline-opacity-100-hover">
                  Returns &amp; Refunds
                </a>
              </li>
              <li className="mb-2">
                <a href="#" className="link-light link-underline-opacity-0 link-underline-opacity-100-hover">
                  Track Order
                </a>
              </li>
            </ul>
          </div>

          <div className="col-6 col-md-4 col-lg-2">
            <h3 className="h6 text-white fw-bold mb-3">Legal</h3>
            <ul className="list-unstyled small mb-0">
              <li className="mb-2">
                <a href="#" className="link-light link-underline-opacity-0 link-underline-opacity-100-hover">
                  Privacy Policy
                </a>
              </li>
              <li className="mb-2">
                <a href="#" className="link-light link-underline-opacity-0 link-underline-opacity-100-hover">
                  Terms of Service
                </a>
              </li>
              <li className="mb-2">
                <a href="#" className="link-light link-underline-opacity-0 link-underline-opacity-100-hover">
                  Cookie Policy
                </a>
              </li>
            </ul>
          </div>
        </div>

        <hr className="border-secondary opacity-25" />

        <div className="row align-items-center pt-3 gy-3">
          <div className="col-md-6 text-center text-md-start">
            <p className="text-secondary small mb-0">{copyrightNotice}</p>
          </div>
          <div className="col-md-6 text-center text-md-end">
            <div className="d-flex justify-content-center justify-content-md-end gap-3 text-secondary fs-4">
              <i className="bi bi-credit-card" aria-hidden="true"></i>
              <i className="bi bi-paypal" aria-hidden="true"></i>
              <i className="bi bi-wallet2" aria-hidden="true"></i>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
