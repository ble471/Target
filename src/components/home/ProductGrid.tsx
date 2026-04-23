import { useState } from 'react';
import { PRODUCTS } from '../../data';
import ProductCard from '../ui/ProductCard';
import { ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ProductGridProps {
  title: string;
  tabs?: string[];
  subtitle?: string;
}

export default function ProductGrid({ title, tabs, subtitle }: ProductGridProps) {
  const [activeTab, setActiveTab] = useState('All');

  const filteredProducts = tabs 
    ? PRODUCTS.filter(product => {
        if (activeTab === 'All') return true;
        return product.category === activeTab;
      })
    : PRODUCTS;

  return (
    <section className="max-w-7xl mx-auto px-4 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 border-b border-gray-100 pb-6">
        <div>
          {subtitle && (
            <p className="text-[11px] text-brand-red font-black uppercase tracking-[0.2em] mb-2">{subtitle}</p>
          )}
          <h2 className="text-3xl md:text-4xl font-display font-black text-brand-dark tracking-tighter">{title}</h2>
        </div>
        
        {tabs ? (
          <div className="flex items-center gap-2 overflow-x-auto pb-2 -mb-2 md:pb-0 md:mb-0 no-scrollbar">
            {tabs.map((tab) => (
              <button 
                key={tab} 
                onClick={() => setActiveTab(tab)}
                className={`flex-shrink-0 px-5 py-2 rounded-full text-sm font-bold transition-all cursor-pointer whitespace-nowrap
                  ${activeTab === tab ? 'bg-brand-red text-white shadow-lg shadow-brand-red/20' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}
                `}
              >
                {tab}
              </button>
            ))}
          </div>
        ) : (
          <button className="flex items-center gap-2 text-brand-red font-bold text-sm group cursor-pointer">
            Explore All
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        )}
      </div>

      <motion.div 
        layout
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6"
      >
        <AnimatePresence mode="popLayout">
          {filteredProducts.map((product) => (
            <motion.div
              layout
              key={product.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.2 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
      
      <AnimatePresence>
        {filteredProducts.length === 0 && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="py-20 text-center"
          >
            <p className="text-gray-400 font-medium">No products found in this category.</p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
