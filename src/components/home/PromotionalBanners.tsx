import { ArrowRight } from 'lucide-react';

export default function PromotionalBanners() {
  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-8 py-12 flex flex-col gap-8">
      {/* Two side-by-side banners */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Banner 1 */}
        <div className="relative group overflow-hidden rounded-[2rem] h-[340px] bg-[#f9f7f4] flex flex-col md:flex-row items-center cursor-pointer">
          <div className="flex-1 p-8 md:p-12 z-10 text-center md:text-left">
            <span className="text-[10px] text-brand-red font-black uppercase tracking-[0.2em] mb-4 inline-block">Exclusive Collection</span>
            <h2 className="text-3xl lg:text-4xl font-display font-black text-brand-dark mb-4 leading-tight">
              Premium chocolate made for <span className="text-brand-red underline decoration-4 underline-offset-4 decoration-brand-yellow/50">sweet days.</span>
            </h2>
            <p className="text-gray-500 font-medium mb-8">Enjoy rich flavors and smooth textures every day.</p>
            <button className="flex items-center gap-2 bg-white text-brand-dark px-6 py-3 rounded-full font-bold text-xs uppercase tracking-wider shadow-lg hover:bg-brand-red hover:text-white transition-all mx-auto md:ml-0">
               Shop Now <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <div className="w-full md:w-1/2 h-48 md:h-full relative overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1511381939415-e44015466834?q=80&w=600&auto=format&fit=crop" 
              alt="Chocolate"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

        {/* Banner 2 */}
        <div className="relative group overflow-hidden rounded-[2rem] h-[340px] bg-[#fdf5f8] flex flex-col md:flex-row items-center cursor-pointer">
          <div className="flex-1 p-8 md:p-12 z-10 text-center md:text-left">
            <span className="text-[10px] text-brand-red font-black uppercase tracking-[0.2em] mb-4 inline-block">Shop Dairy</span>
            <h2 className="text-3xl lg:text-4xl font-display font-black text-brand-dark mb-4 leading-tight">
              Creamy yogurt made for <span className="text-brand-red underline decoration-4 underline-offset-4 decoration-brand-yellow/50">sweet days.</span>
            </h2>
            <p className="text-gray-500 font-medium mb-8">Enjoy smooth flavors and light dairy treats daily.</p>
            <button className="flex items-center gap-2 bg-white text-brand-dark px-6 py-3 rounded-full font-bold text-xs uppercase tracking-wider shadow-lg hover:bg-brand-red hover:text-white transition-all mx-auto md:ml-0">
               Shop Now <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <div className="w-full md:w-1/2 h-48 md:h-full relative overflow-hidden">
             <img 
              src="https://images.unsplash.com/photo-1488477181946-6428a0291777?q=80&w=600&auto=format&fit=crop" 
              alt="Yogurt"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </div>

      {/* Wide Reward Banner */}
      <div className="relative overflow-hidden rounded-[2rem] bg-brand-red p-8 flex flex-col md:flex-row items-center justify-between gap-8 group cursor-pointer shadow-2xl shadow-brand-red/20">
         <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity" />
         <div className="z-10 flex flex-col items-center md:items-start text-center md:text-left">
            <p className="text-brand-yellow font-black text-4xl lg:text-5xl tracking-tighter mb-2">Get <span className="text-white">R10.00 OFF</span></p>
            <p className="text-white/80 font-bold text-sm lg:text-base uppercase tracking-widest">On your first order over R50.00 + Free Delivery</p>
         </div>
         <div className="z-10 bg-white px-8 py-4 rounded-2xl flex items-center gap-4 group/btn">
            <div className="text-left">
               <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Coupon Code:</p>
               <p className="text-xl font-black text-brand-dark tracking-widest">SAVE10</p>
            </div>
            <div className="h-10 w-[1px] bg-gray-100 mx-2" />
            <button className="bg-brand-red text-white py-2 px-6 rounded-lg font-bold text-sm hover:bg-brand-dark transition-all cursor-pointer">
               Copy
            </button>
         </div>
      </div>
    </div>
  );
}
