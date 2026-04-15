import React from 'react';

const PromoBanners = () => {
    return (
        <section className="py-5 bg-white">
            <div className="container">
                <div className="row g-4">
                    <div className="col-md-6">
                        <div className="fc-promo-banner fc-promo-banner--green h-100">
                            <span className="fc-promo-banner__deco fc-promo-banner__deco--tr" aria-hidden="true" />
                            <span className="fc-promo-banner__deco fc-promo-banner__deco--bl" aria-hidden="true" />

                            <div className="fc-promo-banner__content">
                                <span className="fc-promo-badge fc-promo-badge--green">
                                    <span aria-hidden="true">🔥</span> Deal of the Day
                                </span>
                                <h2 className="text-white">Fresh Organic Fruits</h2>
                                <p className="text-white mb-3" style={{ opacity: 0.95, fontSize: '0.95rem' }}>
                                    Get up to 40% off on selected organic fruits
                                </p>
                                <p className="fc-promo-offer-line text-white mb-0">40% OFF</p>
                                <p className="fc-promo-code-line">
                                    Use code: <strong>ORGANIC40</strong>
                                </p>
                                <button type="button" className="fc-promo-cta fc-promo-cta--green">
                                    Shop Now <i className="bi bi-arrow-right ms-1"></i>
                                </button>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-6">
                        <div className="fc-promo-banner fc-promo-banner--citrus h-100">
                            <span className="fc-promo-banner__deco fc-promo-banner__deco--tl" aria-hidden="true" />
                            <span className="fc-promo-banner__deco fc-promo-banner__deco--br" aria-hidden="true" />

                            <div className="fc-promo-banner__content">
                                <span className="fc-promo-badge fc-promo-badge--orange">
                                    <span aria-hidden="true">✨</span> New Arrivals
                                </span>
                                <h2 className="text-white">Exotic Vegetables</h2>
                                <p className="text-white mb-3" style={{ opacity: 0.95, fontSize: '0.95rem' }}>
                                    Discover our latest collection of premium vegetables
                                </p>
                                <p className="fc-promo-offer-line text-white mb-0">25% OFF</p>
                                <p className="fc-promo-code-line">
                                    Use code: <strong>FRESH25</strong>
                                </p>
                                <button type="button" className="fc-promo-cta fc-promo-cta--orange">
                                    Explore Now <i className="bi bi-arrow-right ms-1"></i>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default PromoBanners;
