import React from 'react';

const Features = () => {
  const features = [
        { icon: 'bi-truck', title: 'Free Shipping', text: 'On orders over 500 EGP', tone: 'fc-tone-blue' },
        { icon: 'bi-shield-check', title: 'Secure Payment', text: '100% secure transactions', tone: 'fc-tone-green' },
        { icon: 'bi-arrow-repeat', title: 'Easy Returns', text: '14-day return policy', tone: 'fc-tone-orange' },
        { icon: 'bi-headset', title: '24/7 Support', text: 'Dedicated support team', tone: 'fc-tone-purple' },
    ];

    return (
        <section className="py-4 fc-features-strip">
            <div className="container">
                <div className="row g-3 g-md-4">
                    {features.map((feature, index) => (
                        <div key={index} className="col-md-6 col-xl-3">
                            <div className="d-flex align-items-center h-100 fc-feature-card">
                                <div className={`fc-feature-icon-wrap ${feature.tone} me-3`}>
                                    <i className={`bi ${feature.icon}`} aria-hidden="true"></i>
                                </div>
                                <div>
                                    <h6 className="mb-1">{feature.title}</h6>
                                    <small>{feature.text}</small>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;
