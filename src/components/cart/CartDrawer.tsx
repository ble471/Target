import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Plus, Minus, Info, ChevronRight, AlertCircle, CheckCircle2 } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { PRODUCTS, Product } from '../../data';

export default function CartDrawer() {
  const { items, isOpen, setIsOpen, updateQuantity, removeItem, subtotal, total, substituteItem, clearCart } = useCart();
  const [showCheckout, setShowCheckout] = useState(false);
  const [showAlternativeFor, setShowAlternativeFor] = useState<string | null>(null);

  const minSpend = 100;
  const isMinSpendMet = subtotal >= minSpend;

  const handleCheckout = () => {
    if (isMinSpendMet) {
      setShowCheckout(true);
    }
  };

  const getAlternatives = (productId: string) => {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return [];
    // Just find items in the same category that are NOT the current product
    return PRODUCTS.filter(p => p.category === product.category && p.id !== productId).slice(0, 3);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/50 z-[100] backdrop-blur-sm"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full sm:w-[450px] bg-white z-[101] shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="p-6 border-b border-gray-100 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-black text-brand-dark">Your cart <span className="text-gray-400 font-bold">({items.length})</span></h2>
                <p className="text-xs text-gray-400 font-medium">You're not near the item limit <span className="bg-gray-100 px-1.5 py-0.5 rounded text-[10px] ml-1">{items.length}/45</span></p>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-2 hover:bg-gray-100 rounded-full transition-all cursor-pointer"
              >
                <X className="w-6 h-6 text-brand-dark" />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-6">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center">
                  <div className="bg-gray-50 p-8 rounded-full mb-6">
                    <ShoppingBag className="w-16 h-16 text-gray-200" />
                  </div>
                  <h3 className="text-lg font-black text-brand-dark mb-2">Your cart is empty</h3>
                  <p className="text-gray-500 text-sm font-medium mb-8">Looks like you haven't added anything to your cart yet.</p>
                  <button 
                    onClick={() => setIsOpen(false)}
                    className="bg-brand-red text-white px-8 py-3 rounded-xl font-black text-sm uppercase tracking-wider hover:bg-brand-red/90 transform active:scale-95 transition-all cursor-pointer"
                  >
                    Start Shopping
                  </button>
                </div>
              ) : (
                <div className="flex flex-col gap-6">
                  {/* Category Group - Simulation */}
                  <div className="mb-2">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="text-sm font-black text-brand-dark">Store Items</h4>
                      <ChevronRight className="w-4 h-4 text-gray-400" />
                    </div>
                    
                    <div className="flex flex-col gap-4">
                      {items.map((item) => (
                        <div key={item.id} className="relative">
                          <div className="flex gap-4 items-center">
                            {/* Image */}
                            <div className="w-20 h-20 bg-gray-50 rounded-xl overflow-hidden shrink-0 border border-gray-100">
                              <img src={item.image} alt={item.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                            </div>
                            
                            {/* Content */}
                            <div className="flex-1">
                              <div className="flex justify-between items-start mb-1">
                                <h5 className="text-sm font-bold text-brand-dark leading-tight line-clamp-2 pr-4">{item.name}</h5>
                                <button 
                                  onClick={() => removeItem(item.id)}
                                  className="text-gray-400 hover:text-brand-red transition-colors"
                                >
                                  <X className="w-4 h-4" />
                                </button>
                              </div>
                              
                              <div className="flex items-center justify-between mt-2">
                                {/* Quantity Adjuster */}
                                <div className="flex items-center gap-3 bg-gray-50 rounded-full px-3 py-1.5 border border-gray-100">
                                  <button 
                                    onClick={() => updateQuantity(item.id, -1)}
                                    className="text-brand-dark hover:text-brand-red transition-colors cursor-pointer"
                                  >
                                    <Minus className="w-3.5 h-3.5" />
                                  </button>
                                  <span className="text-sm font-black w-4 text-center">{item.quantity}</span>
                                  <button 
                                    onClick={() => updateQuantity(item.id, 1)}
                                    className="text-brand-dark hover:text-brand-red transition-colors cursor-pointer"
                                  >
                                    <Plus className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                                
                                <span className="text-sm font-black text-brand-dark">R{(item.price * item.quantity).toFixed(2)}</span>
                              </div>
                              
                              {/* Alternative Button */}
                              <button 
                                onClick={() => setShowAlternativeFor(item.id)}
                                className="mt-3 text-[10px] font-black text-gray-400 uppercase tracking-wider hover:text-brand-red transition-colors flex items-center gap-1.5 border border-gray-200 rounded-full px-3 py-1 group/alt"
                              >
                                Select alternative
                                <Info className="w-3 h-3 group-hover/alt:scale-110 transition-transform" />
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Sticky Interaction Feedback (Quantities updated) */}
            <AnimatePresence>
              {items.length > 0 && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mx-6 mb-4 bg-green-50 border border-green-100 rounded-xl px-4 py-3 flex items-center justify-between"
                >
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-500" />
                    <span className="text-xs font-bold text-green-700">Quantities updated.</span>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-medium text-gray-500">Subtotal:</span>
                    <span className="ml-2 text-sm font-black text-brand-dark">R{subtotal.toFixed(2)}</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Footer */}
            <div className="p-6 border-t border-gray-100 bg-gray-50/50">
              <div className="flex flex-col gap-3 mb-6">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-500 font-medium">Cart total</span>
                  <span className="text-brand-dark font-black">R{subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center text-sm font-medium">
                  <span className="text-gray-500">Your savings</span>
                  <span className="text-brand-red">R0.00</span>
                </div>
                <div className="flex justify-between items-center pt-3 border-t border-gray-200">
                  <span className="text-lg font-black text-brand-dark">Amount to pay</span>
                  <span className="text-xl font-black text-brand-red">R{total.toFixed(2)}</span>
                </div>
              </div>

              {!isMinSpendMet && items.length > 0 && (
                <div className="mb-6 bg-orange-50 border border-orange-100 rounded-2xl p-4 flex gap-3">
                  <AlertCircle className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
                  <p className="text-xs font-bold text-orange-800 leading-relaxed">
                    Minimum spend of <span className="font-black underline">R{minSpend.toFixed(2)}</span> (excl. delivery) is required.
                  </p>
                </div>
              )}

              <button 
                disabled={!isMinSpendMet || items.length === 0}
                onClick={handleCheckout}
                className="w-full bg-brand-dark disabled:bg-gray-300 text-white py-5 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-brand-red shadow-xl shadow-brand-dark/10 transition-all cursor-pointer transform active:scale-[0.98]"
              >
                Proceed to checkout
              </button>
            </div>
          </motion.div>

          {/* Alternatives Modal Overlay */}
          <AnimatePresence>
            {showAlternativeFor && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[110] bg-black/60 flex items-center justify-center p-4 backdrop-blur-md"
              >
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.9, opacity: 0 }}
                  className="bg-white rounded-[40px] w-full max-w-md shadow-2xl overflow-hidden"
                >
                  <div className="p-8 border-b border-gray-100 flex items-center justify-between">
                    <h3 className="text-xl font-black text-brand-dark">Alternative for {items.find(i => i.id === showAlternativeFor)?.name}</h3>
                    <button onClick={() => setShowAlternativeFor(null)} className="p-2 hover:bg-gray-100 rounded-full transition-all cursor-pointer">
                      <X className="w-6 h-6" />
                    </button>
                  </div>
                  
                  <div className="p-8 flex flex-col gap-6">
                    <div className="p-4 bg-gray-50 rounded-3xl border border-gray-100 flex gap-4 items-center opacity-60 grayscale scale-[0.98]">
                      <img src={items.find(i => i.id === showAlternativeFor)?.image} className="w-16 h-16 object-cover rounded-2xl" />
                      <div>
                        <p className="text-sm font-bold line-clamp-1">{items.find(i => i.id === showAlternativeFor)?.name}</p>
                        <p className="text-xs text-brand-red font-black">Unavailable</p>
                      </div>
                    </div>

                    <div className="flex flex-col gap-4">
                      <p className="text-xs font-black text-gray-400 uppercase tracking-widest">Choose an alternative</p>
                      {getAlternatives(showAlternativeFor).map(alt => (
                        <div key={alt.id} className="flex items-center justify-between p-4 bg-white border border-gray-100 rounded-3xl hover:border-brand-red hover:shadow-lg transition-all group/card">
                          <div className="flex gap-4 items-center">
                            <img src={alt.image} className="w-16 h-16 object-cover rounded-2xl" />
                            <div>
                              <p className="text-sm font-bold line-clamp-1">{alt.name}</p>
                              <p className="text-sm font-black text-brand-red">R{alt.price.toFixed(2)}</p>
                            </div>
                          </div>
                          <button 
                            onClick={() => {
                              substituteItem(showAlternativeFor, alt);
                              setShowAlternativeFor(null);
                            }}
                            className="bg-gray-100 group-hover/card:bg-brand-red group-hover/card:text-white px-5 py-2 rounded-xl text-xs font-black transition-all cursor-pointer"
                          >
                            Select
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Success Screen Overlay */}
          <AnimatePresence>
            {showCheckout && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[120] bg-white flex items-center justify-center p-4"
              >
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="flex flex-col items-center text-center max-w-sm"
                >
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', delay: 0.2 }}
                    className="w-24 h-24 bg-green-500 text-white rounded-full flex items-center justify-center mb-8 shadow-2xl shadow-green-500/30"
                  >
                    <CheckCircle2 className="w-12 h-12" />
                  </motion.div>
                  <h2 className="text-3xl font-black text-brand-dark mb-4">Order placed successfully!</h2>
                  <p className="text-gray-500 font-medium mb-10 leading-relaxed italic">"Thank you for shopping with us. We're getting your groceries ready for delivery."</p>
                  <div className="flex flex-col w-full gap-4">
                    <button 
                      onClick={() => {
                        setShowCheckout(false);
                        setIsOpen(false);
                        clearCart();
                      }}
                      className="w-full bg-white border-2 border-gray-100 py-4 rounded-2xl font-black text-sm uppercase tracking-widest hover:border-brand-red hover:text-brand-red transition-all cursor-pointer shadow-lg"
                    >
                      Continue shopping
                    </button>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </>
      )}
    </AnimatePresence>
  );
}

// Fixed import for icons in case they were wrong
import { ShoppingBag } from 'lucide-react';
