import React, { useState, useEffect } from 'react';
import ProductCard from './ProductCard';

const ProductGrid = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('https://ecommerce.routemisr.com/api/v1/products')
            .then((res) => res.json())
            .then((data) => {
                const list = Array.isArray(data.data) ? data.data : [];
                setProducts(list);
            })
            .catch((err) => console.error('Error fetching products:', err))
            .finally(() => setLoading(false));
    }, []);

    if (loading) {
        return (
            <div className="container py-5 text-center">
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
            </div>
        );
    }

    return (
        <section className="py-5 bg-white">
            <div className="container">
                <h2 className="d-flex align-items-stretch gap-3 mb-4 fs-4 fw-bold">
                    <span className="fc-category-heading-bar" aria-hidden="true" />
                    <span className="text-dark">
                        Featured <span className="fc-category-title-accent">Products</span>
                    </span>
                </h2>

                <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 row-cols-xl-5 g-4">
                    {products.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ProductGrid;
