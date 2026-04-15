import React from 'react';
import { useLocation } from 'react-router-dom';
import TopBar from '../components/TopBar';
import Navbar from '../components/Navbar';
import BrandProductsHeroBanner from '../components/brands/BrandProductsHeroBanner';
import BrandProductsFiltersRow from '../components/brands/BrandProductsFiltersRow';
import BrandProductsGridSection from '../components/brands/BrandProductsGridSection';
import SignUpFeaturesBanner from '../components/signUp/SignUpFeaturesBanner';
import ProductDetailsSiteFooter from '../components/productDetails/ProductDetailsSiteFooter';

export default function BrandProductsPage() {
  const location = useLocation();
  const brand = location.state?.brand ?? null;

  return (
    <div className="min-vh-100 d-flex flex-column bg-white">
      <TopBar />
      <Navbar />
      <BrandProductsHeroBanner brandName={brand?.name || 'Brand'} brandImage={brand?.image} />
      <BrandProductsFiltersRow brandName={brand?.name || 'Brand'} />
      <main className="flex-grow-1">
        <BrandProductsGridSection />
      </main>
      <SignUpFeaturesBanner />
      <ProductDetailsSiteFooter />
    </div>
  );
}

