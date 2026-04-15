import React from 'react';
import { useLocation } from 'react-router-dom';
import TopBar from '../components/TopBar';
import Navbar from '../components/Navbar';
import ProductDetailsBreadcrumbs from '../components/productDetails/ProductDetailsBreadcrumbs';
import ProductDetailsGallery from '../components/productDetails/ProductDetailsGallery';
import ProductDetailsSummary from '../components/productDetails/ProductDetailsSummary';
import ProductDetailsTabs from '../components/productDetails/ProductDetailsTabs';
import ProductDetailsRelated from '../components/productDetails/ProductDetailsRelated';
import ProductDetailsPreFooter from '../components/productDetails/ProductDetailsPreFooter';
import ProductDetailsSiteFooter from '../components/productDetails/ProductDetailsSiteFooter';

export default function ProductDetailsPage() {
  const { state } = useLocation();
  const product = state?.product ?? null;

  return (
    <div className="min-vh-100 d-flex flex-column bg-white">
      <TopBar />
      <Navbar />
      <ProductDetailsBreadcrumbs product={product} />

      <main className="flex-grow-1">
        <section className="py-4 py-lg-5">
          <div className="container">
            <div className="row g-4 g-lg-5 align-items-start">
              <div className="col-lg-5 col-md-6">
                <ProductDetailsGallery product={product} />
              </div>
              <div className="col-lg-7 col-md-6">
                <ProductDetailsSummary product={product} />
              </div>
            </div>
          </div>
        </section>

        <ProductDetailsTabs product={product} />
        <ProductDetailsRelated />
        <ProductDetailsPreFooter />
        <ProductDetailsSiteFooter />
      </main>
    </div>
  );
}
