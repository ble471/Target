/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Header from './components/layout/Header';
import Hero from './components/home/Hero';
import CategoryGrid from './components/home/CategoryGrid';
import ProductGrid from './components/home/ProductGrid';
import PromotionalBanners from './components/home/PromotionalBanners';
import Footer from './components/layout/Footer';
import CartDrawer from './components/cart/CartDrawer';
import AboutUs from './components/pages/AboutUs';
import ContactUs from './components/pages/ContactUs';
import { CartProvider } from './context/CartContext';
import { useState, useEffect } from 'react';

export default function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'about' | 'contact'>('home');

  // Scroll to top when page changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const renderPage = () => {
    switch (currentPage) {
      case 'about':
        return <AboutUs />;
      case 'contact':
        return <ContactUs />;
      default:
        return (
          <>
            <Hero />
            <CategoryGrid />
            <ProductGrid 
              title="Best Sellers" 
              tabs={['All', 'Combos', 'Fruits', 'Vegetables', 'Pantry', 'Beverages', 'Snacks', 'Cleaning']}
            />
            <PromotionalBanners />
            <ProductGrid 
              title="Featured Deals" 
              subtitle="Top Selection"
              tabs={['All', 'Essential Deals', 'Bulk Savings', 'Fresh Picks', 'Pantry Staples']}
            />
          </>
        );
    }
  };

  return (
    <CartProvider>
      <div className="min-h-screen bg-white">
        <Header onNavigate={setCurrentPage} currentPage={currentPage} />
        
        <main>
          {renderPage()}
        </main>

        <Footer onNavigate={setCurrentPage} />
        <CartDrawer />
      </div>
    </CartProvider>
  );
}

