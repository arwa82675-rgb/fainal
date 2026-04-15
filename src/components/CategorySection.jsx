import React from 'react';

const CategorySection = () => {
    const categories = [
        { name: 'Music', img: 'music.png' },
        { name: "Men's Fashion", img: "Men's Fashion.png" },
        { name: "Women's Fashion", img: "Women's Fashion.png" },
        { name: 'SuperMarket', img: 'Supermarket.png' },
        { name: 'Baby & Toys', img: 'boy & toy.png' },
        { name: 'Home', img: 'home.png' },
        { name: 'Books', img: 'books.png' },
        { name: 'Beauty & Health', img: 'Beauty & Health.png' },
        { name: 'Mobiles', img: 'mobiles.png' },
        { name: 'Electronics', img: 'Electronics.png' },
    ];

    return (
        <section className="py-5 bg-white">
            <div className="container">
                <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
                    <h2 className="d-flex align-items-stretch gap-3 mb-0 fs-4 fw-bold text-dark">
                        <span className="fc-category-heading-bar" aria-hidden="true" />
                        <span>
                            Shop By <span className="fc-category-title-accent">Category</span>
                        </span>
                    </h2>
                    <a href="#" className="fc-view-all-categories text-decoration-none">
                        View All Categories <i className="bi bi-arrow-right ms-1"></i>
                    </a>
                </div>

                <div className="row row-cols-2 row-cols-sm-3 row-cols-md-3 row-cols-lg-6 g-4">
                    {categories.map((cat, index) => (
                        <div key={index} className="col">
                            <div className="fc-category-card">
                                <div className="fc-category-card-img">
                                    <img src={`/assets/${cat.img}`} alt={cat.name} loading="lazy" />
                                </div>
                                <p className="fc-category-card-label">{cat.name}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CategorySection;
