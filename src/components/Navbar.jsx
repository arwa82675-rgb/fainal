import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { clearSession, useSession } from '../auth/session';
import { useWishlist } from '../wishlist/store';
import { useCart } from '../cart/store';

const Navbar = () => {
    const navigate = useNavigate();
    const { user } = useSession();
    const { count } = useWishlist();
    const { totalItems } = useCart();
    const [search, setSearch] = useState('');

    const onSignOut = () => {
        clearSession();
        navigate('/login');
    };

    return (
        <>

            {/* Navbar */}
            <nav className="navbar navbar-expand-lg bg-white py-3 border-bottom">
                <div className="container align-items-center">

                    {/* Logo */}
                    <Link className="navbar-brand d-flex align-items-center" to="/">
                        <img src="/assets/logo.png" alt="FreshCart" height="32" />
                        <span className="ms-2 fw-bold fs-5 text-dark">FreshCart</span>
                    </Link>

                    {/* Search */}
                    <div className="d-none d-lg-block mx-4 flex-grow-1">
                        <form
                            className="input-group"
                            onSubmit={(e) => {
                                e.preventDefault();
                                const q = search.trim();
                                navigate(q ? `/search?q=${encodeURIComponent(q)}&page=1` : '/search?page=1');
                            }}
                        >
                            <input
                                type="text"
                                className="form-control rounded-start-pill"
                                placeholder="Search for products, brands and more..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                            <button type="submit" className="btn btn-success rounded-end-pill px-3">
                                <i className="bi bi-search text-white"></i>
                            </button>
                        </form>
                    </div>

                    {/* Right Side */}
                    <div className="d-flex align-items-center">

                        {/* Nav Links */}
                        <ul className="navbar-nav me-3 d-none d-lg-flex flex-row">
                            <li className="nav-item me-3">
                                <Link className="nav-link fw-semibold" to="/">
                                    Home
                                </Link>
                            </li>
                            <li className="nav-item me-3">
                                <Link className="nav-link fw-semibold" to="/products">
                                    Shop
                                </Link>
                            </li>
                            <li className="nav-item me-3">
                                <Link className="nav-link fw-semibold" to="/categories">
                                    Categories
                                </Link>
                            </li>
                            <li className="nav-item me-3">
                                <Link className="nav-link fw-semibold" to="/brands">
                                    Brands
                                </Link>
                            </li>
                        </ul>

                        {/* Support */}
                        <div className="d-none d-lg-flex align-items-center me-3">
                            <i className="bi bi-headset fs-5 me-1 text-success"></i>
                            <span className="small">Support 24/7</span>
                        </div>

                        {/* Icons */}
                        <div className="d-flex align-items-center">
                            <Link className="nav-link position-relative me-3" to="/wishlist" aria-label="Wishlist">
                                <i className="bi bi-heart fs-5"></i>
                                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-success">{count}</span>
                            </Link>

                            <Link className="nav-link position-relative me-3" to="/cart" aria-label="Cart">
                                <i className="bi bi-cart3 fs-5"></i>
                                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-success">{totalItems}</span>
                            </Link>

                            {user?.name ? (
                                <div className="d-flex align-items-center gap-2">
                                    <span className="d-none d-lg-flex align-items-center text-dark small fw-semibold">
                                        <i className="bi bi-person-circle me-2"></i>
                                        {user.name}
                                    </span>
                                    <button
                                        type="button"
                                        className="btn btn-outline-secondary rounded-pill px-4"
                                        onClick={onSignOut}
                                    >
                                        Sign Out
                                    </button>
                                </div>
                            ) : (
                                <Link to="/login" className="btn btn-success rounded-pill px-4 text-white text-decoration-none">
                                    Sign In
                                </Link>
                            )}
                        </div>

                    </div>
                </div>
            </nav>
        </>
    );
};

export default Navbar;