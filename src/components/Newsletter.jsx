import React from 'react';

const Newsletter = () => {
    return (
        <section
            className="py-5"
            style={{ background: 'linear-gradient(160deg, #f0fdf5 0%, #ffffff 70%)' }}
        >
            <div className="container py-2">
                <div className="row g-4 align-items-stretch">

                    {/* ===== Left: Newsletter ===== */}
                    <div className="col-lg-7">
                        <div className="h-100 d-flex flex-column justify-content-center pe-lg-4">

                            {/* Icon + Label */}
                            <div className="d-flex align-items-center mb-4">
                                <div
                                    className="rounded-3 me-3 flex-shrink-0 d-flex align-items-center justify-content-center"
                                    style={{ width: '52px', height: '52px', background: '#16a34a' }}
                                >
                                    <i className="bi bi-envelope-fill text-white fs-5"></i>
                                </div>
                                <div>
                                    <span
                                        className="fw-bold text-uppercase d-block lh-1 mb-1"
                                        style={{ color: '#16a34a', fontSize: '0.78rem', letterSpacing: '0.08em' }}
                                    >
                                        Newsletter
                                    </span>
                                    <span className="text-muted" style={{ fontSize: '0.82rem' }}>
                                        50,000+ subscribers
                                    </span>
                                </div>
                            </div>

                            {/* Heading */}
                            <h2 className="fw-bold mb-3 lh-sm" style={{ fontSize: '2.1rem' }}>
                                Get the Freshest Updates{' '}
                                <span style={{ color: '#16a34a' }}>Delivered Free</span>
                            </h2>

                            {/* Subtitle */}
                            <p className="text-muted mb-4" style={{ fontSize: '0.95rem' }}>
                                Weekly recipes, seasonal offers & exclusive member perks.
                            </p>

                            {/* Feature Pills */}
                            <div className="d-flex flex-wrap gap-2 mb-4">
                                {[
                                    { icon: 'bi-leaf-fill', label: 'Fresh Picks Weekly' },
                                    { icon: 'bi-truck', label: 'Free Delivery Codes' },
                                    { icon: 'bi-tag-fill', label: 'Members-Only Deals' },
                                ].map(({ icon, label }) => (
                                    <span
                                        key={label}
                                        className="badge rounded-pill px-3 py-2 d-flex align-items-center gap-2"
                                        style={{
                                            background: 'rgba(25,200,100,0.07)',
                                            border: '1px solid rgba(25,200,100,0.25)',
                                            color: '#222',
                                            fontWeight: 500,
                                            fontSize: '0.87rem',
                                        }}
                                    >
                                        <i className={`bi ${icon}`} style={{ color: '#16a34a' }}></i>
                                        {label}
                                    </span>
                                ))}
                            </div>

                            {/* Email Input */}
                            <div className="d-flex gap-2 flex-column flex-sm-row" style={{ maxWidth: '580px' }}>
                                <input
                                    type="email"
                                    className="form-control form-control-lg flex-grow-1"
                                    placeholder="you@example.com"
                                    style={{
                                        borderRadius: '10px',
                                        border: '1.5px solid #e2e8f0',
                                        fontSize: '0.95rem',
                                    }}
                                />
                                <button
                                    type="button"
                                    className="btn btn-lg text-white px-4 d-flex align-items-center gap-2 flex-shrink-0"
                                    style={{ background: '#16a34a', borderRadius: '10px', fontWeight: 600 }}
                                >
                                    Subscribe <i className="bi bi-arrow-right"></i>
                                </button>
                            </div>
                            <small className="text-muted mt-2" style={{ fontSize: '0.8rem' }}>
                                Unsubscribe anytime. No spam, ever.
                            </small>
                        </div>
                    </div>

                    {/* ===== Right: Mobile App ===== */}
                    <div className="col-lg-5">
                        <div
                            className="h-100 d-flex flex-column justify-content-center p-4 p-lg-5"
                            style={{
                                background: 'linear-gradient(160deg, #0d1f18 0%, #132b20 60%, #0d1a14 100%)',
                                borderRadius: '20px',
                            }}
                        >
                            {/* Badge */}
                            <div className="mb-3">
                                <span
                                    className="badge rounded-pill px-3 py-2 text-white"
                                    style={{ background: 'rgba(255,255,255,0.1)', fontSize: '0.72rem', letterSpacing: '0.05em' }}
                                >
                                     MOBILE APP
                                </span>
                            </div>

                            <h3 className="fw-bold text-white mb-2" style={{ fontSize: '1.4rem' }}>
                                Shop Faster on Our App
                            </h3>
                            <p className="mb-4 small" style={{ color: 'rgba(255,255,255,0.45)' }}>
                                Get app-exclusive deals & 15% off your first order.
                            </p>

                            {/* Store Buttons */}
                            <div className="d-grid gap-2 mb-4">
                                {[
                                    { icon: 'bi-apple', top: 'DOWNLOAD ON', bottom: 'App Store' },
                                    { icon: 'bi-google-play', top: 'GET IT ON', bottom: 'Google Play' },
                                ].map(({ icon, top, bottom }) => (
                                    <button
                                        key={bottom}
                                        type="button"
                                        className="btn d-flex align-items-center px-3 py-2 rounded-3 text-white"
                                        style={{
                                            background: 'rgba(255,255,255,0.07)',
                                            border: '1px solid rgba(255,255,255,0.1)',
                                        }}
                                    >
                                        <i className={`bi ${icon} fs-4 me-3`}></i>
                                        <div className="text-start">
                                            <small className="d-block lh-1" style={{ fontSize: '0.68rem', opacity: 0.65, letterSpacing: '0.05em' }}>
                                                {top}
                                            </small>
                                            <span className="fw-bold" style={{ fontSize: '0.95rem' }}>{bottom}</span>
                                        </div>
                                    </button>
                                ))}
                            </div>

                            {/* Rating */}
                            <div className="d-flex align-items-center gap-2">
                                <span className="text-warning">★★★★★</span>
                                <span className="small" style={{ color: 'rgba(255,255,255,0.45)' }}>
                                    4.9 · 100K+ downloads
                                </span>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Newsletter;