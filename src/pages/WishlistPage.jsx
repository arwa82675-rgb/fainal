import React from 'react';
import { Link } from 'react-router-dom';
import TopBar from '../components/TopBar';
import Navbar from '../components/Navbar';
import SignUpFeaturesBanner from '../components/signUp/SignUpFeaturesBanner';
import ProductDetailsSiteFooter from '../components/productDetails/ProductDetailsSiteFooter';
import { removeFromWishlist, useWishlist } from '../wishlist/store';
import { addToCart } from '../cart/store';

function formatPrice(p) {
  const n = Number(p);
  if (!Number.isFinite(n)) return '';
  return n.toLocaleString('en-US');
}

export default function WishlistPage() {
  const { items } = useWishlist();

  return (
    <div className="min-vh-100 d-flex flex-column bg-white">
      <TopBar />
      <Navbar />

      <main className="flex-grow-1 bg-white">
        <div className="container py-4 py-lg-5">
          <div className="small text-muted mb-3">Home / Wishlist</div>

          <div className="d-flex align-items-start gap-3 mb-4">
            <span className="rounded-3 bg-danger bg-opacity-10 text-danger d-inline-flex align-items-center justify-content-center p-2">
              <i className="bi bi-heart-fill"></i>
            </span>
            <div>
              <div className="h5 fw-bold mb-1">My Wishlist</div>
              <div className="small text-muted">{items.length} items saved</div>
            </div>
          </div>

          <div className="border rounded-4 overflow-hidden">
            <div className="table-responsive">
              <table className="table mb-0 align-middle">
                <thead className="table-light">
                  <tr className="small text-muted">
                    <th className="fw-semibold">Product</th>
                    <th className="fw-semibold text-center">Price</th>
                    <th className="fw-semibold text-center">Status</th>
                    <th className="fw-semibold text-center">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((p) => {
                    const id = p?.id || p?._id;
                    const title = p?.title || p?.name || 'Product';
                    const category = p?.category?.name || '';
                    const price = p?.priceAfterDiscount ?? p?.price;
                    const oldPrice = p?.priceAfterDiscount != null ? p?.price : null;
                    return (
                      <tr key={id}>
                        <td>
                          <div className="d-flex align-items-center gap-3">
                            {p?.imageCover ? (
                              <img
                                src={p.imageCover}
                                alt=""
                                width="44"
                                height="44"
                                className="rounded-3 border bg-light object-fit-cover flex-shrink-0"
                                loading="lazy"
                              />
                            ) : (
                              <span className="rounded-3 border bg-light d-inline-flex align-items-center justify-content-center p-3 flex-shrink-0">
                                <i className="bi bi-image text-muted"></i>
                              </span>
                            )}
                            <div className="overflow-hidden">
                              <div className="fw-semibold text-dark small text-truncate">{title}</div>
                              <div className="text-muted small text-truncate">{category}</div>
                            </div>
                          </div>
                        </td>
                        <td className="text-center">
                          <div className="fw-semibold small text-dark">{formatPrice(price)} EGP</div>
                          {oldPrice ? (
                            <div className="small text-muted text-decoration-line-through">{formatPrice(oldPrice)} EGP</div>
                          ) : null}
                        </td>
                        <td className="text-center">
                          <span className="badge rounded-pill bg-success bg-opacity-10 text-success fw-semibold px-3 py-2">
                            <span className="me-1">●</span>In Stock
                          </span>
                        </td>
                        <td className="text-center">
                          <div className="d-inline-flex align-items-center gap-2">
                            <button type="button" className="btn btn-success btn-sm px-3" onClick={() => addToCart(p, 1)}>
                              <i className="bi bi-cart3 me-2"></i>
                              Add to Cart
                            </button>
                            <button
                              type="button"
                              className="btn btn-outline-secondary btn-sm"
                              aria-label="Remove"
                              onClick={() => removeFromWishlist(id)}
                            >
                              <i className="bi bi-trash"></i>
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}

                  {items.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="text-center py-5 text-muted">
                        Your wishlist is empty.
                      </td>
                    </tr>
                  ) : null}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-4">
            <Link to="/products" className="small text-muted text-decoration-none d-inline-flex align-items-center">
              <i className="bi bi-arrow-left me-2"></i>
              Continue Shopping
            </Link>
          </div>
        </div>
      </main>

      <SignUpFeaturesBanner />
      <ProductDetailsSiteFooter />
    </div>
  );
}

