import React from 'react';
import TopBar from '../components/TopBar';
import Navbar from '../components/Navbar';
import ProductsHeroBanner from '../components/products/ProductsHeroBanner';
import ProductsGridSection from '../components/products/ProductsGridSection';
import SignUpFeaturesBanner from '../components/signUp/SignUpFeaturesBanner';
import ProductDetailsSiteFooter from '../components/productDetails/ProductDetailsSiteFooter';

export default function ProductsPage() {
  return (
    <div className="min-vh-100 d-flex flex-column bg-white">
      <TopBar />
      <Navbar />
      <ProductsHeroBanner />
      <main className="flex-grow-1">
        <ProductsGridSection />
      </main>
      <SignUpFeaturesBanner />
      <ProductDetailsSiteFooter />
    </div>
  );
}

