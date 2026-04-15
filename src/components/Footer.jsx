import React from 'react';

const Footer = () => {
    return (
        <footer className="site-footer mt-0">
            <div className="container">
                <div className="row g-4 g-lg-5 mb-4">
                    <div className="col-lg-4 col-md-12">
                        <img src="/assets/logo.png" alt="FreshCart" height="32" className="mb-3" />
                        <p className="text-muted pe-lg-4 small lh-lg mb-4">
                            FreshCart is your destination for quality groceries and lifestyle products. Competitive
                            prices, fast delivery, and a seamless checkout experience.
                        </p>
                        <div className="d-flex flex-wrap gap-2 mb-3 small text-white-50">
                            <span className="d-flex align-items-center me-3">
                                <i className="bi bi-telephone me-2 text-primary"></i>
                                +1 (800) 123-4567
                            </span>
                            <span className="d-flex align-items-center">
                                <i className="bi bi-envelope me-2 text-primary"></i>
                                support@freshcart.com
                            </span>
                        </div>
                        <div className="d-flex gap-2">
                            <a href="#" className="btn btn-outline-primary btn-sm rounded-circle" aria-label="Facebook">
                                <i className="bi bi-facebook"></i>
                            </a>
                            <a href="#" className="btn btn-outline-primary btn-sm rounded-circle" aria-label="Twitter">
                                <i className="bi bi-twitter-x"></i>
                            </a>
                            <a href="#" className="btn btn-outline-primary btn-sm rounded-circle" aria-label="Instagram">
                                <i className="bi bi-instagram"></i>
                            </a>
                            <a href="#" className="btn btn-outline-primary btn-sm rounded-circle" aria-label="YouTube">
                                <i className="bi bi-youtube"></i>
                            </a>
                        </div>
                    </div>

                    <div className="col-6 col-md-6 col-lg-2">
                        <h5>Shop</h5>
                        <ul className="footer-links">
                            <li>
                                <a href="#">All Products</a>
                            </li>
                            <li>
                                <a href="#">Categories</a>
                            </li>
                            <li>
                                <a href="#">Brands</a>
                            </li>
                            <li>
                                <a href="#">Electronics</a>
                            </li>
                            <li>
                                <a href="#">Offers</a>
                            </li>
                        </ul>
                    </div>

                    <div className="col-6 col-md-6 col-lg-2">
                        <h5>Account</h5>
                        <ul className="footer-links">
                            <li>
                                <a href="#">My Account</a>
                            </li>
                            <li>
                                <a href="#">Order History</a>
                            </li>
                            <li>
                                <a href="#">Wishlist</a>
                            </li>
                            <li>
                                <a href="#">Shopping Cart</a>
                            </li>
                            <li>
                                <a href="#">Sign In</a>
                            </li>
                        </ul>
                    </div>

                    <div className="col-6 col-md-6 col-lg-2">
                        <h5>Support</h5>
                        <ul className="footer-links">
                            <li>
                                <a href="#">Contact Us</a>
                            </li>
                            <li>
                                <a href="#">Help Center</a>
                            </li>
                            <li>
                                <a href="#">Shipping Info</a>
                            </li>
                            <li>
                                <a href="#">Returns &amp; Refunds</a>
                            </li>
                            <li>
                                <a href="#">Track Order</a>
                            </li>
                        </ul>
                    </div>

                    <div className="col-6 col-md-6 col-lg-2">
                        <h5>Legal</h5>
                        <ul className="footer-links">
                            <li>
                                <a href="#">Privacy Policy</a>
                            </li>
                            <li>
                                <a href="#">Terms of Service</a>
                            </li>
                            <li>
                                <a href="#">Cookie Policy</a>
                            </li>
                        </ul>
                    </div>
                </div>

                <hr />

                <div className="row pt-2 align-items-center gy-3">
                    <div className="col-md-6 text-center text-md-start">
                        <p className="text-muted small mb-0">© 2026 FreshCart. All rights reserved.</p>
                    </div>
                    <div className="col-md-6 text-center text-md-end">
                        <div className="d-flex justify-content-center justify-content-md-end gap-3 align-items-center opacity-75">
                            <i className="bi bi-credit-card fs-4" title="Visa" aria-hidden="true"></i>
                            <i className="bi bi-paypal fs-4" aria-hidden="true"></i>
                            <i className="bi bi-wallet2 fs-4" aria-hidden="true"></i>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
