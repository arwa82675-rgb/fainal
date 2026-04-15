import React, { useState, useEffect, useMemo } from 'react';
import { getGalleryImages } from './productDetailsUtils';

export default function ProductDetailsGallery({ product }) {
  const images = useMemo(() => getGalleryImages(product), [product]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (product) {
      setActive(0);
    } else {
      setActive(Math.min(3, Math.max(0, images.length - 1)));
    }
  }, [product?.id, images.length]);

  const mainSrc = images[Math.min(active, images.length - 1)] ?? images[0];
  const alt = product?.title ?? 'Product';

  return (
    <div>
      <div className="ratio ratio-1x1 bg-light rounded border mb-3">
        <img
          src={mainSrc}
          alt={alt}
          className="object-fit-contain p-3 p-lg-4 w-100 h-100"
        />
      </div>
      <div className="row g-2 row-cols-4">
        {images.map((src, idx) => (
          <div className="col" key={`${src}-${idx}`}>
            <button
              type="button"
              className={`btn p-0 w-100 h-100 border bg-white rounded ${
                idx === active ? 'border-primary border-3' : 'border-2 border-light'
              }`}
              onClick={() => setActive(idx)}
              aria-label={`View image ${idx + 1}`}
            >
              <span className="ratio ratio-1x1 d-block">
                <img src={src} alt="" className="object-fit-cover rounded w-100 h-100" />
              </span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
