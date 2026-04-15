import React from 'react';
import { useNavigate } from 'react-router-dom';
import { buildStars } from './productDetails/productDetailsUtils';
import { toggleWishlist, useWishlist } from '../wishlist/store';
import { addToCart, useCart } from '../cart/store';

const ProductCard = ({ product }) => {
    const navigate = useNavigate();
    const { has } = useWishlist();
    const { has: inCart } = useCart();
    const rating = Number(product.ratingsAverage) || 0;
    const reviewCount = product.ratingsQuantity ?? 0;
    const hasDiscount =
        product.priceAfterDiscount != null && Number(product.priceAfterDiscount) < Number(product.price);
    const displayPrice = hasDiscount ? product.priceAfterDiscount : product.price;
    const starTypes = buildStars(rating);

    return (
        <div className="col">
            <article className="product-card">
                <div className="product-card-media">
                    <div className="product-card-actions" aria-label="Quick actions">
                        <button
                            type="button"
                            className="btn"
                            title="Wishlist"
                            aria-label="Toggle wishlist"
                            onClick={() => toggleWishlist(product)}
                        >
                            <i className={`bi ${has(product.id) ? 'bi-heart-fill' : 'bi-heart'}`}></i>
                        </button>
                        <button type="button" className="btn" title="Compare" aria-label="Compare product">
                            <i className="bi bi-arrow-left-right"></i>
                        </button>
                        <button
                            type="button"
                            className="btn"
                            title="Quick view"
                            aria-label="Quick view"
                            onClick={() => navigate('/product', { state: { product } })}
                        >
                            <i className="bi bi-eye"></i>
                        </button>
                    </div>
                    <img src={product.imageCover} alt={product.title} className="product-img" />
                </div>

                <div className="product-category">{product.category?.name ?? 'Product'}</div>
                <h3 className="product-title">{product.title}</h3>

                <div className="product-rating-row">
                    <span className="product-stars" aria-hidden="true">
                        {starTypes.map((type, idx) => (
                            <i
                                key={idx}
                                className={
                                    type === 'full'
                                        ? 'bi bi-star-fill product-star product-star--full'
                                        : type === 'half'
                                          ? 'bi bi-star-half product-star product-star--half'
                                          : 'bi bi-star product-star product-star--empty'
                                }
                            />
                        ))}
                    </span>
                    <span className="product-rating-meta">
                        {rating.toFixed(1)} ({reviewCount})
                    </span>
                </div>

                <div className="price-row">
                    <span className="price product-price-display">
                        {displayPrice} EGP
                        {hasDiscount && (
                            <span className="text-decoration-line-through text-muted small fw-normal ms-2">
                                {product.price} EGP
                            </span>
                        )}
                    </span>
                    <button
                        type="button"
                        className="btn btn-primary product-add-btn rounded-circle"
                        aria-label={inCart(product.id) ? 'Already in cart' : 'Add to cart'}
                        onClick={() => addToCart(product, 1)}
                    >
                        <i className={`bi ${inCart(product.id) ? 'bi-check-lg' : 'bi-plus-lg'}`}></i>
                    </button>
                </div>
            </article>
        </div>
    );
};

export default ProductCard;
