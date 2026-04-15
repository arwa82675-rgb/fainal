import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function CategoryCard({ category }) {
  const navigate = useNavigate();

  return (
    <div className="col">
      <button
        type="button"
        className="w-100 text-start btn p-0 border-0 bg-transparent"
        onClick={() => navigate(`/categories/${category._id}`, { state: { category } })}
      >
        <div className="card border-0 shadow-sm rounded-4 h-100">
          <div className="card-body p-3 p-lg-4">
            <div className="ratio ratio-1x1 mb-3">
              <img
                src={category.image}
                alt={category.name}
                className="w-100 h-100 object-fit-cover rounded-3 bg-light"
                loading="lazy"
              />
            </div>
            <div className="text-center">
              <div className="fw-semibold text-dark small">{category.name}</div>
            </div>
          </div>
        </div>
      </button>
    </div>
  );
}

