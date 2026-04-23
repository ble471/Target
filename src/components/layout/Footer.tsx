import { Facebook, Twitter, Instagram, Youtube, MapPin, Phone, Mail, Send } from 'lucide-react';

export default function Footer({ onNavigate }: { onNavigate: (page: 'home' | 'about' | 'contact') => void }) {
  return (
    <footer className="bg-gray-50 pt-20 pb-10 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        {/* Newsletter Section */}
        <div className="bg-brand-red rounded-3xl p-8 lg:p-12 flex flex-col lg:flex-row items-center justify-between gap-8 mb-20 shadow-2xl shadow-brand-red/20">
          <div className="text-center lg:text-left flex items-start gap-6">
            <div className="bg-white/20 p-4 rounded-2xl hidden md:block">
              <Send className="w-8 h-8 text-white" />
            </div>
            <div>
              <h2 className="text-3xl font-display font-black text-white mb-2 tracking-tight">Stay updated with our newsletter</h2>
              <p className="text-white/80 font-medium">Subscribe now and get 15% off on your next order!</p>
            </div>
          </div>
          <div className="w-full lg:w-auto flex flex-col sm:flex-row gap-3">
             <input 
              type="email" 
              placeholder="Enter your email address" 
              className="px-8 py-4 rounded-2xl bg-white outline-none w-full sm:w-[350px] font-medium text-brand-dark shadow-xl"
             />
             <button className="bg-brand-dark text-white px-10 py-4 rounded-2xl font-black text-sm uppercase tracking-wider hover:bg-brand-yellow hover:text-brand-dark transition-all cursor-pointer shadow-xl">
               Subscribe
             </button>
          </div>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="flex flex-col gap-6">
             <div 
               onClick={() => onNavigate('home')}
               className="flex items-center gap-2 cursor-pointer group"
             >
                <div className="bg-brand-red p-1.5 rounded-lg group-hover:scale-105 transition-transform">
                   <span className="text-white font-display font-bold text-lg tracking-tighter">T</span>
                </div>
                <span className="font-display font-black text-xl tracking-tighter text-brand-dark italic">
                   TARGET <span className="text-brand-red">CASH & CARRY</span>
                </span>
             </div>
             <p className="text-gray-500 font-medium leading-relaxed">
               Quality grocery and wholesale products delivered right to your doorstep. Your trusted neighborhood partner for fresh daily living.
             </p>
             <div className="flex items-center gap-3">
                {[Facebook, Twitter, Instagram, Youtube].map((Icon, i) => (
                  <button key={i} className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:text-brand-red hover:border-brand-red hover:bg-white transition-all cursor-pointer">
                    <Icon className="w-5 h-5" />
                  </button>
                ))}
             </div>
          </div>

          <div>
            <h3 className="text-lg font-black text-brand-dark mb-6">Shopping Guide</h3>
            <ul className="flex flex-col gap-4">
              {[
                { name: 'Home', value: 'home' as const },
                { name: 'About Us', value: 'about' as const },
                { name: 'Contact Us', value: 'contact' as const }
              ].map((link) => (
                <li key={link.name}>
                  <button 
                    onClick={() => onNavigate(link.value)}
                    className="text-gray-500 font-medium hover:text-brand-red transition-all cursor-pointer"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
              {['Delivery Information', 'Privacy Policy', 'Terms & Conditions', 'Support Center'].map((link) => (
                <li key={link}>
                  <button className="text-gray-500 font-medium hover:text-brand-red transition-all cursor-pointer">{link}</button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-black text-brand-dark mb-6">Product Categories</h3>
            <ul className="flex flex-col gap-4">
              {['Fruits & Vegetables', 'Dairy & Eggs', 'Beverages', 'Bread & Bakery', 'Special Offers'].map((link) => (
                <li key={link}>
                  <button 
                    onClick={() => onNavigate('home')}
                    className="text-gray-500 font-medium hover:text-brand-red transition-all cursor-pointer"
                  >
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-1">
            <h3 className="text-lg font-black text-brand-dark mb-6">Store Contact</h3>
            <ul className="flex flex-col gap-6">
              <li className="flex gap-4 cursor-pointer group" onClick={() => onNavigate('contact')}>
                <MapPin className="w-6 h-6 text-brand-red shrink-0 group-hover:scale-110 transition-transform" />
                <p className="text-gray-500 font-medium leading-tight group-hover:text-brand-red transition-colors">
                  18 Paragon Pl, <br />
                  Phoenix Industrial, <br />
                  Phoenix, 4068
                </p>
              </li>
              <li className="flex gap-4">
                <Phone className="w-6 h-6 text-brand-red shrink-0" />
                <p className="text-gray-500 font-medium">031 001 4138</p>
              </li>
              <li className="flex gap-4">
                <Mail className="w-6 h-6 text-brand-red shrink-0" />
                <p className="text-gray-500 font-medium">info@targetcashcarry.co.za</p>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-1 mt-8 lg:mt-0">
            <h3 className="text-lg font-black text-brand-dark mb-6">Operating Hours</h3>
            <ul className="flex flex-col gap-3">
              <li className="flex justify-between text-sm">
                <span className="text-gray-400 font-bold">Mon - Fri</span>
                <span className="text-brand-dark font-black">6:00 - 17:00</span>
              </li>
              <li className="flex justify-between text-sm">
                <span className="text-gray-400 font-bold">Saturday</span>
                <span className="text-brand-dark font-black">6:00 - 16:00</span>
              </li>
              <li className="flex justify-between text-sm">
                <span className="text-gray-400 font-bold">Sunday</span>
                <span className="text-brand-dark font-black">6:00 - 15:00</span>
              </li>
              <li className="mt-4 pt-4 border-t border-gray-100 flex flex-col gap-1">
                <span className="text-[10px] text-brand-red font-black uppercase tracking-widest">Public Holidays</span>
                <span className="text-xs text-gray-500 font-bold italic">Freedom Day: 6:00 - 17:00</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-gray-200 flex flex-col md:flex-row items-center justify-between gap-6">
           <p className="text-gray-400 text-xs font-bold uppercase tracking-widest">
             © {new Date().getFullYear()} Target Cash & Carry. All rights reserved.
           </p>
           <div className="flex items-center gap-6">
              <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-4 opacity-50 grayscale hover:grayscale-0 transition-all cursor-pointer" referrerPolicy="no-referrer" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-6 opacity-50 grayscale hover:grayscale-0 transition-all cursor-pointer" referrerPolicy="no-referrer" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="Paypal" className="h-4 opacity-50 grayscale hover:grayscale-0 transition-all cursor-pointer" referrerPolicy="no-referrer" />
           </div>
        </div>
      </div>
    </footer>
  );
}
