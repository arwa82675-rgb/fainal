import React from 'react';
import TopBar from '../components/TopBar';
import Navbar from '../components/Navbar';
import ForgotPasswordMarketing from '../components/forgotPassword/ForgotPasswordMarketing';
import VerifyResetCodeFormCard from '../components/forgotPassword/VerifyResetCodeFormCard';
import SignUpFeaturesBanner from '../components/signUp/SignUpFeaturesBanner';
import ProductDetailsSiteFooter from '../components/productDetails/ProductDetailsSiteFooter';

export default function VerifyResetCodePage() {
  return (
    <div className="min-vh-100 d-flex flex-column bg-white">
      <TopBar />
      <Navbar />

      <main className="flex-grow-1 bg-light py-5">
        <div className="container py-lg-4">
          <div className="row g-4 g-xl-5 align-items-center">
            <div className="col-lg-6 order-2 order-lg-1">
              <ForgotPasswordMarketing />
            </div>
            <div className="col-lg-6 order-1 order-lg-2">
              <VerifyResetCodeFormCard />
            </div>
          </div>
        </div>
      </main>

      <SignUpFeaturesBanner />
      <ProductDetailsSiteFooter copyrightNotice="© 2024 FreshCart. All rights reserved." />
    </div>
  );
}

