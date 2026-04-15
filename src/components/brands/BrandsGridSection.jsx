import React, { useEffect, useState } from 'react';
import { getAllBrands } from '../../api/brands';
import BrandCard from './BrandCard';

export default function BrandsGridSection() {
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let ignore = false;
    async function load() {
      setLoading(true);
      setError('');
      try {
        const data = await getAllBrands();
        if (!ignore) setBrands(data);
      } catch (err) {
        if (!ignore) setError(err.message || 'Failed to load brands.');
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
    <section className="py-4 py-lg-5 bg-white">
      <div className="container">
        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        ) : error ? (
          <div className="alert alert-danger" role="alert">
            {error}
          </div>
        ) : (
          <div className="row row-cols-2 row-cols-md-4 row-cols-lg-6 g-3 g-lg-4">
            {brands.map((b) => (
              <BrandCard key={b._id} brand={b} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

