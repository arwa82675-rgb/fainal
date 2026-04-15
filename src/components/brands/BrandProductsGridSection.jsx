import React, { useEffect, useMemo, useState } from 'react';
import { useLocation, useParams } from 'react-router-dom';
import { getBrand } from '../../api/brands';
import { getProductsByBrand } from '../../api/products';
import ProductGridCard from '../products/ProductGridCard';

export default function BrandProductsGridSection() {
  const { brandId } = useParams();
  const location = useLocation();
  const [brand, setBrand] = useState(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const brandFromState = useMemo(() => location.state?.brand ?? null, [location.state]);

  useEffect(() => {
    let ignore = false;
    async function load() {
      setLoading(true);
      setError('');
      try {
        const [b, prods] = await Promise.all([
          brandFromState ? Promise.resolve(brandFromState) : getBrand(brandId),
          getProductsByBrand(brandId),
        ]);
        if (!ignore) {
          setBrand(b);
          setProducts(prods);
        }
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
  }, [brandId, brandFromState]);

  const name = brand?.name || 'Brand';

  return (
    <section className="py-3 py-lg-4 bg-white">
      <div className="container">
        <div className="small text-muted mb-3">Showing {products.length} products</div>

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
          <div className="row row-cols-2 row-cols-md-3 row-cols-lg-4 g-3 g-lg-4">
            {products.map((p) => (
              <ProductGridCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

