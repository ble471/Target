import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section className="relative h-[400px] md:h-[500px] lg:h-[600px] overflow-hidden bg-gray-50 rounded-3xl mx-4 lg:mx-8 my-6">
      <div className="absolute inset-0">
        <img 
          src="https://lh3.googleusercontent.com/gps-cs-s/APNQkAFKcVA9Jr0mMZ1be32PJunpAPFBKxZvRNwdOxJHhxz6e2OzoTR29LGf4eEWdozfeu3bm6R2956AHrE67xizTTOq8bxzXZaqPoJpD1-r5sFCoMCe3qO2RKwAwH-qYvE6pTpZbUfKwwhZbS85=s680-w680-h510-rw" 
          alt="Fresh Groceries"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-transparent" />
      </div>
      
      <div className="relative h-full max-w-7xl mx-auto px-8 flex flex-col justify-center items-start z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-xl"
        >
          <span className="inline-block px-4 py-1.5 bg-brand-yellow text-brand-dark font-bold text-xs uppercase tracking-widest rounded-full mb-6">
            Premium Quality
          </span>
          <h1 className="font-display font-black text-5xl md:text-6xl lg:text-7xl text-white leading-[0.9] mb-6 tracking-tighter">
            Fresh Foods for <br /> 
            <span className="text-brand-yellow">Daily Living.</span>
          </h1>
          <p className="text-gray-100 text-lg md:text-xl font-medium mb-10 max-w-sm">
            Organic, nutritional, and high-quality grocery products for your family.
          </p>
          <button className="flex items-center gap-3 bg-brand-red text-white hover:bg-brand-dark px-10 py-4 rounded-full font-black text-sm uppercase tracking-wider transition-all group cursor-pointer shadow-xl shadow-brand-red/20">
            Shop Now
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
