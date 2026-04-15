import React from 'react';
import TopBar from '../components/TopBar';
import Navbar from '../components/Navbar';
import SignUpWelcome from '../components/signUp/SignUpWelcome';
import SignUpFormCard from '../components/signUp/SignUpFormCard';
import SignUpFeaturesBanner from '../components/signUp/SignUpFeaturesBanner';
import ProductDetailsSiteFooter from '../components/productDetails/ProductDetailsSiteFooter';

export default function SignUpPage() {
  return (
    <div className="min-vh-100 d-flex flex-column bg-white">
      <TopBar />
      <Navbar />

      <main className="flex-grow-1 py-5">
        <div className="container">
          <div className="row g-4 g-lg-5 align-items-start">
            <div className="col-lg-6">
              <SignUpWelcome />
            </div>
            <div className="col-lg-6">
              <SignUpFormCard />
            </div>
          </div>
        </div>
      </main>

      <SignUpFeaturesBanner />
      <ProductDetailsSiteFooter copyrightNotice="© 2024 FreshCart. All rights reserved." />
    </div>
  );
}
