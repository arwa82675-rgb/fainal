import React from 'react';
import TopBar from '../components/TopBar';
import Navbar from '../components/Navbar';
import BrandsHeroBanner from '../components/brands/BrandsHeroBanner';
import BrandsGridSection from '../components/brands/BrandsGridSection';
import SignUpFeaturesBanner from '../components/signUp/SignUpFeaturesBanner';
import ProductDetailsSiteFooter from '../components/productDetails/ProductDetailsSiteFooter';

export default function BrandsPage() {
  return (
    <div className="min-vh-100 d-flex flex-column bg-white">
      <TopBar />
      <Navbar />
      <BrandsHeroBanner />
      <main className="flex-grow-1">
        <BrandsGridSection />
      </main>
      <SignUpFeaturesBanner />
      <ProductDetailsSiteFooter />
    </div>
  );
}

