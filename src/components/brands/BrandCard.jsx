import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function BrandCard({ brand }) {
  const navigate = useNavigate();

  return (
    <div className="col">
      <button
        type="button"
        className="w-100 text-start btn p-0 border-0 bg-transparent"
        onClick={() => navigate(`/brands/${brand._id}`, { state: { brand } })}
      >
        <div className="card border-0 shadow-sm rounded-4 h-100">
          <div className="card-body p-3 p-lg-4 d-flex flex-column align-items-center justify-content-center">
            <div className="ratio ratio-1x1 w-100 mb-3">
              <div className="w-100 h-100 border rounded-3 d-flex align-items-center justify-content-center bg-white">
                <img src={brand.image} alt={brand.name} className="img-fluid" loading="lazy" />
              </div>
            </div>
            <div className="small text-muted">{brand.name}</div>
          </div>
        </div>
      </button>
    </div>
  );
}

