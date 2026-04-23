import { Star, Heart, ShoppingCart, Expand } from 'lucide-react';
import { Product } from '../../data';
import { motion } from 'motion/react';
import { useCart } from '../../context/CartContext';

export default function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();

  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="bg-white border border-gray-100 rounded-2xl p-4 group relative flex flex-col h-full"
    >
      {/* Badge */}
      {product.tag && (
        <span className="absolute top-4 left-4 bg-brand-red text-white text-[11px] font-black px-2 py-1 rounded-md z-10">
          {product.tag}
        </span>
      )}
      
      {/* Action Buttons (Hidden by default) */}
      <div className="absolute top-4 right-4 flex flex-col gap-2 z-10 opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-300">
        <button className="p-2 bg-white rounded-full shadow-lg border border-gray-100 hover:bg-brand-red hover:text-white hover:border-brand-red transition-all cursor-pointer">
          <Heart className="w-4 h-4" />
        </button>
        <button className="p-2 bg-white rounded-full shadow-lg border border-gray-100 hover:bg-brand-red hover:text-white hover:border-brand-red transition-all cursor-pointer">
          <Expand className="w-4 h-4" />
        </button>
      </div>

      {/* Image */}
      <div className="relative aspect-square mb-4 overflow-hidden rounded-xl bg-gray-100">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Info */}
      <div className="flex-1 flex flex-col">
        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-1">{product.category}</p>
        <h3 className="font-bold text-sm text-brand-dark line-clamp-2 mb-2 group-hover:text-brand-red transition-colors flex-1">
          {product.name}
        </h3>
        
        {/* Rating */}
        <div className="flex items-center gap-1 mb-3">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className={`w-3.5 h-3.5 ${i < product.rating ? 'fill-brand-yellow text-brand-yellow' : 'text-gray-200'}`} />
          ))}
          <span className="text-[11px] text-gray-400 font-medium ml-1">({product.reviews})</span>
        </div>

        {/* Price & Action */}
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100/50">
          <div>
            <p className="text-xl font-black text-brand-red">R{product.price.toFixed(2)}</p>
            {product.originalPrice && (
              <p className="text-xs text-gray-400 line-through">R{product.originalPrice.toFixed(2)}</p>
            )}
          </div>
          <button 
            onClick={() => addItem(product)}
            className="sm:hidden lg:flex items-center gap-2 bg-gray-100 hover:bg-brand-red text-brand-dark hover:text-white px-4 py-2 rounded-xl transition-all font-bold text-xs cursor-pointer group/btn"
          >
            <ShoppingCart className="w-4 h-4" />
            <span>Add</span>
          </button>
          <button 
            onClick={() => addItem(product)}
            className="lg:hidden p-3 bg-brand-red text-white flex items-center justify-center rounded-xl cursor-pointer"
          >
             <ShoppingCart className="w-5 h-5" />
          </button>
        </div>
        
        <p className="mt-4 text-[10px] text-gray-400 font-medium flex items-center gap-1">
          Shipping in <span className="text-brand-dark font-bold">7 hours 2 minutes</span>
        </p>
        <p className="text-[10px] text-green-500 font-black uppercase tracking-tighter mt-1 hover:underline cursor-pointer">
          In Stock
        </p>
      </div>
    </motion.div>
  );
}
