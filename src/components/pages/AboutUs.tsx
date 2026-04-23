import { Rocket, Target, ShieldCheck, ShoppingBag, Truck, Users } from 'lucide-react';
import { motion } from 'motion/react';

export default function AboutUs() {
  const stats = [
    { label: 'Founded', value: '2015', icon: <Rocket className="w-5 h-5" /> },
    { label: 'Customers', value: '50k+', icon: <Users className="w-5 h-5" /> },
    { label: 'Deliveries', value: '100k+', icon: <Truck className="w-5 h-5" /> },
    { label: 'Products', value: '5k+', icon: <ShoppingBag className="w-5 h-5" /> },
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative py-24 bg-brand-dark overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1200&auto=format&fit=crop')] bg-cover bg-center mix-blend-overlay" />
        </div>
        <div className="max-w-7xl mx-auto px-4 lg:px-8 relative z-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-display font-black text-white mb-6 uppercase tracking-tighter"
          >
            Our <span className="text-brand-red italic underline decoration-brand-yellow decoration-4 underline-offset-8">Mission</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-white/80 max-w-2xl mx-auto font-medium leading-relaxed"
          >
            Target Cash & Carry is more than just a wholesaler. We are your neighbors, dedicated to providing the Phoenix community with fresh, affordable, and high-quality essentials every single day.
          </motion.p>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="bg-brand-red/10 w-12 h-12 rounded-2xl flex items-center justify-center mb-6">
                <Target className="w-6 h-6 text-brand-red" />
              </div>
              <h2 className="text-3xl md:text-4xl font-black text-brand-dark mb-6 leading-tight uppercase tracking-tight">
                Quality you can trust, <br />
                <span className="text-brand-red italic">Prices you can afford.</span>
              </h2>
              <p className="text-gray-500 font-medium text-lg leading-relaxed mb-8">
                Since our founding, we have worked tirelessly to bridge the gap between premium wholesale products and local retail accessibility. We believe that everyone deserves fresh produce and pantry staples without breaking the bank.
              </p>
              <div className="grid grid-cols-2 gap-6">
                {stats.map((stat, i) => (
                  <div key={i} className="p-4 bg-gray-50 rounded-2xl border border-gray-100 group hover:border-brand-red transition-all">
                    <div className="text-brand-red mb-2 transition-transform group-hover:scale-110">{stat.icon}</div>
                    <p className="text-2xl font-black text-brand-dark leading-none mb-1">{stat.value}</p>
                    <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/5] rounded-[2rem] bg-gray-200 overflow-hidden shadow-2xl relative">
                <img 
                  src="https://images.unsplash.com/photo-1574484284002-952d92456975?q=80&w=800&auto=format&fit=crop" 
                  alt="Store front" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-brand-red/20 mix-blend-multiply" />
              </div>
              <div className="absolute -bottom-8 -left-8 p-8 bg-brand-yellow rounded-3xl shadow-xl max-w-xs hidden sm:block">
                <ShieldCheck className="w-10 h-10 text-brand-dark mb-4" />
                <p className="font-black text-brand-dark text-lg leading-tight">100% Quality Guaranteed on every purchase.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-gray-50 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-black text-brand-dark uppercase tracking-tight mb-4 text-center">Our Core Values</h2>
            <div className="w-24 h-1 bg-brand-red mx-auto rounded-full" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Community First', desc: 'We are rooted in Phoenix and prioritize local needs in everything we do.', icon: <Users className="w-6 h-6" /> },
              { title: 'Freshness Always', desc: 'Daily arrivals of produce direct from farms ensure the highest quality.', icon: <LeafyGreen className="w-6 h-6" /> },
              { title: 'Absolute Integrity', desc: 'Transparent pricing and honest business practices define our brand.', icon: <ShieldCheck className="w-6 h-6" /> },
            ].map((value, i) => (
              <div key={i} className="bg-white p-8 rounded-[2.5rem] shadow-sm hover:shadow-xl transition-all border border-gray-100 flex flex-col items-center text-center group">
                <div className="bg-gray-50 p-4 rounded-2xl mb-6 group-hover:bg-brand-red group-hover:text-white transition-all">
                  {value.icon}
                </div>
                <h3 className="text-xl font-black text-brand-dark mb-4 uppercase tracking-tight">{value.title}</h3>
                <p className="text-gray-500 font-medium leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

// Missing icon in imports check
import { LeafyGreen } from 'lucide-react';
