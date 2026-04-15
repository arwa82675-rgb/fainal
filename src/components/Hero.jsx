import React, { useState } from 'react';

const slides = [
  {
    id: 1,
    title: 'Fresh Products Delivered to your Door',
    description: 'Get 25% off your first order',
    btn1: 'Shop Now',
    btn2: 'View Deals',
  },
  {
    id: 2,
    title: 'Premium Quality Guaranteed',
    description: 'Fresh from farm to your table',
    btn1: 'Shop Now',
    btn2: 'Learn More',
  },
  {
    id: 3,
    title: 'Fast & Free Delivery',
    description: 'Same day delivery available',
    btn1: 'Order Now',
    btn2: 'Delivery Info',
  },
];

const COVER_IMAGE = '/assets/nrd-D6Tu_L3chLE-unsplash.jpg';

const Hero = () => {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((i) => (i === 0 ? slides.length - 1 : i - 1));
  const next = () => setCurrent((i) => (i === slides.length - 1 ? 0 : i + 1));

  const slide = slides[current];

  return (
    <section
      className="position-relative overflow-hidden fc-hero"
      style={{
        backgroundImage: `linear-gradient(105deg, rgba(6, 56, 32, 0.92) 0%, rgba(6, 56, 32, 0.55) 42%, rgba(6, 56, 32, 0.2) 100%), url(${COVER_IMAGE})`,
      }}
    >
      <button
        type="button"
        onClick={prev}
        className="fc-hero-arrow position-absolute top-50 start-0 translate-middle-y ms-2 ms-md-4 d-none d-md-flex"
        style={{ zIndex: 10 }}
        aria-label="Previous slide"
      >
        <i className="bi bi-chevron-left fs-5"></i>
      </button>

      <button
        type="button"
        onClick={next}
        className="fc-hero-arrow position-absolute top-50 end-0 translate-middle-y me-2 me-md-4 d-none d-md-flex"
        style={{ zIndex: 10 }}
        aria-label="Next slide"
      >
        <i className="bi bi-chevron-right fs-5"></i>
      </button>

      <div className="container fc-hero-inner d-flex align-items-center">
        <div className="row w-100 py-5 py-md-0">
          <div className="col-lg-7 col-md-8 py-md-5">
            <h1 className="fc-hero-title text-white mb-3">{slide.title}</h1>
            <p className="fc-hero-sub mb-4">{slide.description}</p>
            <div className="d-flex flex-wrap gap-3">
              <button type="button" className="btn btn-light">
                {slide.btn1}
              </button>
              <button type="button" className="btn btn-outline-light">
                {slide.btn2}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div
        className="position-absolute bottom-0 start-50 translate-middle-x mb-4 d-flex gap-2"
        role="tablist"
        aria-label="Hero slides"
      >
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setCurrent(i)}
            className={`border-0 p-0 rounded-pill ${i === current ? 'bg-white' : 'bg-white bg-opacity-50'}`}
            style={{ width: i === current ? '26px' : '9px', height: '9px' }}
            aria-label={`Go to slide ${i + 1}`}
            aria-current={i === current ? 'true' : undefined}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;
