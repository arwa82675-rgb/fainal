import React from 'react';

export default function SubcategoryCard({ subcategory }) {
  return (
    <div className="col">
      <div className="card border-0 shadow-sm rounded-4 h-100">
        <div className="card-body p-4 d-flex align-items-center gap-3">
          <span className="rounded-3 bg-success bg-opacity-10 text-success d-inline-flex align-items-center justify-content-center p-2">
            <i className="bi bi-folder2-open"></i>
          </span>
          <div className="fw-semibold text-dark small">{subcategory.name}</div>
        </div>
      </div>
    </div>
  );
}

