import React from 'react';
import TopBar from '../components/TopBar';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Features from '../components/Features';
import CategorySection from '../components/CategorySection';
import PromoBanners from '../components/PromoBanners';
import ProductGrid from '../components/ProductGrid';
import Newsletter from '../components/Newsletter';
import SignUpFeaturesBanner from '../components/signUp/SignUpFeaturesBanner';
import ProductDetailsSiteFooter from '../components/productDetails/ProductDetailsSiteFooter';

export default function Home() {
  return (
    <div className="App">
      <TopBar />

      <Navbar />

      <main>
        <Hero />
        <Features />
        <CategorySection />
        <PromoBanners />
        <ProductGrid />
        <Newsletter />
        <SignUpFeaturesBanner />
      </main>

      <ProductDetailsSiteFooter />
    </div>
  );
}
