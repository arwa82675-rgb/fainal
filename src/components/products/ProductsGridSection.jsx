import React, { useEffect, useState } from 'react';
import { getAllProducts } from '../../api/products';
import ProductGridCard from './ProductGridCard';
import ProductsToolbar from './ProductsToolbar';

export default function ProductsGridSection() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let ignore = false;
    async function load() {
      setLoading(true);
      setError('');
      try {
        const data = await getAllProducts();
        if (!ignore) setProducts(data);
      } catch (err) {
        if (!ignore) setError(err.message || 'Failed to load products.');
      } finally {
        if (!ignore) setLoading(false);
      }
    }
    load();
    return () => {
      ignore = true;
    };
  }, []);

  return (
    <section className="py-3 py-lg-4 bg-white">
      <div className="container">
        <ProductsToolbar count={products.length} />
        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-success" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        ) : error ? (
          <div className="alert alert-danger" role="alert">
            {error}
          </div>
        ) : (
          <div className="row row-cols-2 row-cols-md-4 row-cols-lg-5 g-3 g-lg-4">
            {products.map((product) => (
              <ProductGridCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

