import React, { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { getCategory, getSubcategoriesOnCategory } from '../../api/categories';
import SubcategoryCard from './SubcategoryCard';

export default function SubcategoriesGridSection() {
  const { categoryId } = useParams();
  const location = useLocation();
  const [category, setCategory] = useState(null);
  const [subcategories, setSubcategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const categoryFromState = useMemo(() => location.state?.category ?? null, [location.state]);

  useEffect(() => {
    let ignore = false;
    async function load() {
      setLoading(true);
      setError('');
      try {
        const [cat, subs] = await Promise.all([
          categoryFromState ? Promise.resolve(categoryFromState) : getCategory(categoryId),
          getSubcategoriesOnCategory(categoryId),
        ]);
        if (!ignore) {
          setCategory(cat);
          setSubcategories(subs);
        }
      } catch (err) {
        if (!ignore) setError(err.message || 'Failed to load subcategories.');
      } finally {
        if (!ignore) setLoading(false);
      }
    }
    load();
    return () => {
      ignore = true;
    };
  }, [categoryId, categoryFromState]);

  const name = category?.name || 'Category';

  return (
    <section className="py-4 py-lg-5 bg-white">
      <div className="container">
        <div className="mb-3">
          <Link to="/categories" className="text-muted text-decoration-none small d-inline-flex align-items-center">
            <i className="bi bi-arrow-left me-2"></i>
            Back to Categories
          </Link>
        </div>

        <div className="fw-bold text-dark mb-4 small">
          {subcategories.length} Subcategories in {name}
        </div>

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
          <div className="row row-cols-1 row-cols-md-2 row-cols-lg-4 g-3 g-lg-4">
            {subcategories.map((s) => (
              <SubcategoryCard key={s._id} subcategory={s} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

