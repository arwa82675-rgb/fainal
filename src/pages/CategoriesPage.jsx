import React from 'react';
import TopBar from '../components/TopBar';
import Navbar from '../components/Navbar';
import CategoriesHeroBanner from '../components/categories/CategoriesHeroBanner';
import CategoriesGridSection from '../components/categories/CategoriesGridSection';
import SignUpFeaturesBanner from '../components/signUp/SignUpFeaturesBanner';
import ProductDetailsSiteFooter from '../components/productDetails/ProductDetailsSiteFooter';

export default function CategoriesPage() {
  return (
    <div className="min-vh-100 d-flex flex-column bg-white">
      <TopBar />
      <Navbar />
      <CategoriesHeroBanner />
      <main className="flex-grow-1">
        <CategoriesGridSection />
      </main>
      <SignUpFeaturesBanner />
      <ProductDetailsSiteFooter />
    </div>
  );
}

