import React from 'react';

export default function SubcategoriesHeroBanner({ categoryName, categoryImage }) {
  return (
    <section className="bg-success bg-gradient py-4 border-bottom">
      <div className="container">
        <div className="small text-white text-opacity-75 mb-2">Home / Categories / {categoryName}</div>
        <div className="d-flex align-items-center gap-3 text-white">
          <span className="rounded-3 bg-white bg-opacity-25 d-inline-flex align-items-center justify-content-center p-2">
            {categoryImage ? (
              <img
                src={categoryImage}
                alt=""
                className="rounded-2 object-fit-cover"
                width="32"
                height="32"
              />
            ) : (
              <i className="bi bi-folder2 fs-5"></i>
            )}
          </span>
          <div>
            <h1 className="h4 fw-bold mb-1">{categoryName}</h1>
            <p className="small mb-0 text-white text-opacity-75">Choose a subcategory to browse products</p>
          </div>
        </div>
      </div>
    </section>
  );
}

