import { Search, User, Heart, ShoppingBag, Menu, ChevronDown, Percent, MapPin, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { useCart } from '../../context/CartContext';

export default function Header({ 
  onNavigate, 
  currentPage 
}: { 
  onNavigate: (page: 'home' | 'about' | 'contact') => void;
  currentPage: string;
}) {
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  const categories = ['All', 'Combos', 'Fruits', 'Vegetables', 'Pantry', 'Beverages', 'Snacks', 'Cleaning'];
  const { totalCount, subtotal, setIsOpen } = useCart();

  return (
    <header className="w-full">
      {/* Top Bar for Promos & Info */}
      <div className="bg-brand-red text-white py-2 px-4 text-center text-xs sm:text-sm font-medium">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-8">
          <span className="flex items-center gap-2">
            <Phone className="w-3 h-3 sm:w-4 h-4" />
            Call Us: 031 001 4138
          </span>
          <span className="flex items-center gap-2">
            <MapPin className="w-3 h-3 sm:w-4 h-4" />
            Phoenix Industrial, Durban
          </span>
          <span className="hidden lg:flex items-center gap-2">
            <ChevronDown className="w-3 h-3 sm:w-4 h-4 rotate-180" />
            Mon-Fri: 06:00 - 17:00
          </span>
        </div>
      </div>

      {/* Main Header */}
      <div className="border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-4 flex items-center justify-between gap-8">
          {/* Logo */}
          <div 
            onClick={() => onNavigate('home')}
            className="flex-shrink-0 flex items-center gap-2 cursor-pointer group"
          >
            <div className="p-1 group-hover:scale-105 transition-transform">
               <img src="https://z-p3-scontent.fdur7-1.fna.fbcdn.net/v/t39.30808-6/615402112_122123411162994335_6711312250887567986_n.jpg?_nc_cat=103&ccb=1-7&_nc_sid=1d70fc&_nc_ohc=SPQ3_uxp-XgQ7kNvwE_fwRG&_nc_oc=AdqJcJgSWvCC48tr23sgMFZpzm5itNvmNa4bKxmZza2A0K2cnMLoO09iFb23fsytW5k&_nc_zt=23&_nc_ht=z-p3-scontent.fdur7-1.fna&_nc_gid=CVT_B3rT9fZcK-HzYujgSA&_nc_ss=7a289&oh=00_Af2BW8mOXDgBMfOUXCxafULT1FpZjXdjwD23jM4HTAiRGA&oe=69EF2193" alt="Target Cash & Carry Logo" className="h-12 w-auto object-contain" referrerPolicy="no-referrer" />
            </div>
            <span className="font-display font-black text-2xl tracking-tighter text-brand-dark hidden sm:block">
              <span className="text-brand-red">TARGET</span> <span className="text-brand-yellow">CASH & CARRY</span>
            </span>
          </div>

          {/* Search Bar */}
          <div className="hidden md:flex flex-1 max-w-2xl relative">
             <div className="flex w-full bg-gray-50 rounded-full border border-gray-200 focus-within:border-brand-red transition-all">
                <div className="px-5 border-r border-gray-200 flex items-center gap-2 cursor-pointer hover:bg-gray-100 rounded-l-full transition-colors" onClick={() => setIsCategoryOpen(!isCategoryOpen)}>
                  <span className="text-sm font-medium text-gray-500">All</span>
                  <ChevronDown className="w-4 h-4 text-gray-400" />
                </div>
                <input 
                  type="text" 
                  placeholder="Search for products..." 
                  className="w-full bg-transparent px-4 py-2.5 outline-none text-sm"
                />
                <button className="px-6 flex items-center justify-center text-gray-500 hover:text-brand-red transition-colors">
                  <Search className="w-5 h-5" />
                </button>
             </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-4 lg:gap-6 text-brand-dark">
            <button className="hidden sm:flex items-center gap-2 group cursor-pointer">
              <div className="relative p-2 rounded-full group-hover:bg-gray-100 transition-all">
                <User className="w-5 h-5" />
              </div>
              <div className="text-left leading-tight hidden lg:block">
                <p className="text-[10px] text-gray-500 font-medium uppercase tracking-wider">Welcome</p>
                <p className="text-sm font-bold">Account</p>
              </div>
            </button>
            <button className="relative p-2 rounded-full hover:bg-gray-100 transition-all cursor-pointer">
              <Heart className="w-5 h-5" />
              <span className="absolute top-1 right-1 bg-brand-red text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">0</span>
            </button>
            <button 
              onClick={() => setIsOpen(true)}
              className="flex items-center gap-3 group cursor-pointer bg-brand-red sm:bg-transparent p-2 sm:p-0 rounded-full sm:rounded-none"
            >
              <div className="relative sm:p-2 sm:rounded-full sm:group-hover:bg-gray-100 transition-all text-white sm:text-brand-dark">
                <ShoppingBag className="w-5 h-5" />
                <span className="absolute top-0 right-0 sm:top-1 sm:right-1 bg-brand-yellow sm:bg-brand-red text-brand-dark sm:text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full border-2 border-white">
                  {totalCount}
                </span>
              </div>
              <div className="text-left leading-tight hidden lg:block">
                <p className="text-[10px] text-gray-500 font-medium uppercase tracking-wider">Cart</p>
                <p className="text-sm font-bold">R{subtotal.toFixed(2)}</p>
              </div>
            </button>
            <button className="md:hidden">
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>

      {/* Navigation Bar */}
      <nav className="border-b border-gray-100 hidden md:block">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-3 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <div className="relative">
              <button 
                onClick={() => setIsCategoryOpen(!isCategoryOpen)}
                className="flex items-center gap-3 bg-brand-red text-white px-6 py-2 rounded-lg font-bold text-sm tracking-tight hover:bg-brand-red/90 transition-all cursor-pointer"
              >
                <Menu className="w-4 h-4" />
                All Categories
                <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isCategoryOpen ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {isCategoryOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute top-full left-0 mt-2 w-56 bg-white rounded-xl shadow-2xl border border-gray-100 py-3 z-50"
                  >
                    {categories.map((cat) => (
                      <button
                        key={cat}
                        className="w-full text-left px-6 py-2.5 text-sm font-bold text-gray-700 hover:bg-gray-50 hover:text-brand-red transition-all cursor-pointer"
                        onClick={() => {
                          setIsCategoryOpen(false);
                          onNavigate('home');
                        }}
                      >
                        {cat}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <ul className="flex items-center gap-8">
              {[
                { name: 'Home', value: 'home' as const },
                { name: 'Shop', value: 'home' as const },
                { name: 'About Us', value: 'about' as const },
                { name: 'Blog', value: 'home' as const },
                { name: 'Contact Us', value: 'contact' as const }
              ].map((item) => (
                <li key={item.name}>
                  <button 
                    onClick={() => onNavigate(item.value)}
                    className={`flex items-center gap-1 text-sm font-bold transition-all cursor-pointer ${
                      currentPage === item.value ? 'text-brand-red' : 'text-gray-800 hover:text-brand-red'
                    }`}
                  >
                    {item.name}
                    {(item.name === 'Home' || item.name === 'Shop' || item.name === 'Blog') && <ChevronDown className="w-3 h-3 text-gray-400" />}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 text-sm font-bold cursor-pointer hover:text-brand-red transition-colors">
              On Sale <span className="bg-brand-red text-white text-[10px] px-1.5 py-0.5 rounded">-50%</span>
              <ChevronDown className="w-3 h-3 text-gray-400" />
            </div>
            <div className="flex items-center gap-2 text-sm font-bold cursor-pointer hover:text-brand-red transition-colors">
              Best Sellers
              <ChevronDown className="w-3 h-3 text-gray-400" />
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
