import React from 'react';

const RELATED = [
  {
    id: 1,
    title: 'Casual Blouse',
    category: "Women's Fashion",
    price: 199,
    oldPrice: null,
    sale: null,
    img: 'https://images.unsplash.com/photo-1564257631407-4deb1f99d992?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 2,
    title: 'Summer Dress',
    category: "Women's Fashion",
    price: 259,
    oldPrice: null,
    sale: null,
    img: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 3,
    title: 'Classic Tote',
    category: 'Accessories',
    price: 320,
    oldPrice: null,
    sale: null,
    img: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 4,
    title: 'Leather Belt',
    category: "Men's Fashion",
    price: 89,
    oldPrice: null,
    sale: null,
    img: 'https://images.unsplash.com/photo-1624222247344-550fb60583fd?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 5,
    title: 'Evening Wrap',
    category: "Women's Fashion",
    price: 179,
    oldPrice: 199,
    sale: '-10%',
    img: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=400&q=80',
  },
];

function RelatedCard({ item }) {
  return (
    <div className="col">
      <div className="card h-100 border shadow-sm position-relative">
        {item.sale && (
          <span className="badge bg-danger position-absolute top-0 start-0 m-2 z-1">{item.sale}</span>
        )}
        <div className="position-absolute top-0 end-0 p-2 z-1 d-flex flex-column gap-1">
          <button
            type="button"
            className="btn btn-light btn-sm rounded-circle border shadow-sm px-2 py-2 lh-1"
            aria-label="Wishlist"
          >
            <i className="bi bi-heart text-secondary"></i>
          </button>
          <button
            type="button"
            className="btn btn-light btn-sm rounded-circle border shadow-sm px-2 py-2 lh-1"
            aria-label="Compare"
          >
            <i className="bi bi-arrow-left-right text-secondary"></i>
          </button>
          <button
            type="button"
            className="btn btn-light btn-sm rounded-circle border shadow-sm px-2 py-2 lh-1"
            aria-label="Quick view"
          >
            <i className="bi bi-eye text-secondary"></i>
          </button>
        </div>
        <div className="ratio ratio-1x1 bg-light">
          <img src={item.img} alt={item.title} className="object-fit-contain p-3 w-100 h-100" />
        </div>
        <div className="card-body d-flex flex-column">
          <p className="text-muted small mb-1 text-uppercase">{item.category}</p>
          <h3 className="card-title fs-6 fw-bold text-dark mb-2">{item.title}</h3>
          <div className="text-warning small mb-2">
            <i className="bi bi-star-fill"></i>
            <i className="bi bi-star-fill"></i>
            <i className="bi bi-star-fill"></i>
            <i className="bi bi-star-fill"></i>
            <i className="bi bi-star-half"></i>
            <span className="text-muted ms-1">(4.5)</span>
          </div>
          <div className="mt-auto d-flex justify-content-between align-items-end">
            <div>
              <span className="fw-bold text-dark">{item.price} EGP</span>
              {item.oldPrice && (
                <span className="text-decoration-line-through text-muted small ms-2">{item.oldPrice} EGP</span>
              )}
            </div>
            <button
              type="button"
              className="btn btn-success rounded-3 px-2 py-2 lh-1 d-flex align-items-center justify-content-center"
              aria-label="Add to cart"
            >
              <i className="bi bi-plus-lg text-white"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ProductDetailsRelated() {
  return (
    <section className="py-5 bg-light border-top border-bottom">
      <div className="container">
        <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
          <h2 className="h4 fw-bold mb-0 d-flex align-items-stretch gap-3">
            <span className="border-start border-5 border-success rounded-1" aria-hidden="true"></span>
            <span className="text-dark">
              You May Also <span className="text-success">Like</span>
            </span>
          </h2>
          <div className="d-flex gap-2">
            <button type="button" className="btn btn-outline-secondary rounded-circle" aria-label="Previous">
              <i className="bi bi-chevron-left"></i>
            </button>
            <button type="button" className="btn btn-outline-secondary rounded-circle" aria-label="Next">
              <i className="bi bi-chevron-right"></i>
            </button>
          </div>
        </div>
        <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-5 g-4">
          {RELATED.map((item) => (
            <RelatedCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
