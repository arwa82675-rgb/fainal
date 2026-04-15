import React from 'react';
import { useLocation } from 'react-router-dom';
import TopBar from '../components/TopBar';
import Navbar from '../components/Navbar';
import SubcategoriesHeroBanner from '../components/categories/SubcategoriesHeroBanner';
import SubcategoriesGridSection from '../components/categories/SubcategoriesGridSection';
import SignUpFeaturesBanner from '../components/signUp/SignUpFeaturesBanner';
import ProductDetailsSiteFooter from '../components/productDetails/ProductDetailsSiteFooter';

export default function SubcategoriesPage() {
  const location = useLocation();
  const category = location.state?.category ?? null;

  return (
    <div className="min-vh-100 d-flex flex-column bg-white">
      <TopBar />
      <Navbar />
      <SubcategoriesHeroBanner categoryName={category?.name || 'Category'} categoryImage={category?.image} />
      <main className="flex-grow-1">
        <SubcategoriesGridSection />
      </main>
      <SignUpFeaturesBanner />
      <ProductDetailsSiteFooter />
    </div>
  );
}

