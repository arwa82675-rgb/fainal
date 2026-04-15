import React, { useEffect, useState } from 'react';
import { getAllCategories } from '../../api/categories';
import CategoryCard from './CategoryCard';

export default function CategoriesGridSection() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let ignore = false;
    async function load() {
      setLoading(true);
      setError('');
      try {
        const data = await getAllCategories();
        if (!ignore) setCategories(data);
      } catch (err) {
        if (!ignore) setError(err.message || 'Failed to load categories.');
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
            <div className="spinner-border text-success" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        ) : error ? (
          <div className="alert alert-danger" role="alert">
            {error}
          </div>
        ) : (
          <div className="row row-cols-2 row-cols-md-3 row-cols-lg-5 g-3 g-lg-4">
            {categories.map((cat) => (
              <CategoryCard key={cat._id} category={cat} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

