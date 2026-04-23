import { MapPin, Phone, Mail, Clock, Send, MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';

export default function ContactUs() {
  const contactInfo = [
    { 
      label: 'Visit Us', 
      value: '18 Paragon Pl, Phoenix Industrial, 4068', 
      icon: <MapPin className="w-6 h-6" />,
      action: 'Get Directions'
    },
    { 
      label: 'Call Us', 
      value: '031 001 4138', 
      icon: <Phone className="w-6 h-6" />,
      action: 'Call Now'
    },
    { 
      label: 'Email Us', 
      value: 'info@targetcashcarry.co.za', 
      icon: <Mail className="w-6 h-6" />,
      action: 'Send Email'
    },
  ];

  const openingHours = [
    { day: 'Mon - Fri', hours: '6:00 AM – 5:00 PM' },
    { day: 'Saturday', hours: '6:00 AM – 4:00 PM' },
    { day: 'Sunday', hours: '6:00 AM – 3:00 PM' },
    { day: 'Public Holidays', hours: '6:00 AM – 5:00 PM (Freedom Day)', isHoliday: true },
  ];

  return (
    <div className="bg-white min-h-screen">
      {/* Header Section */}
      <section className="bg-brand-red py-20 px-4 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-yellow/20 rounded-full blur-3xl -mr-48 -mt-48" />
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-display font-black text-white mb-6 uppercase tracking-tighter"
          >
            Get In <span className="text-brand-dark italic">Touch</span>
          </motion.h1>
          <p className="text-white/80 text-lg font-medium max-w-xl mx-auto uppercase tracking-widest">
            Have a question or want to place a bulk order? Our team is ready to help you.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-24 max-w-7xl mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* Contact Details & Form */}
          <div className="lg:col-span-7 flex flex-col gap-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {contactInfo.map((info, i) => (
                <div key={i} className="p-8 bg-gray-50 rounded-[2.5rem] border border-gray-100 hover:border-brand-red transition-all group shadow-sm hover:shadow-xl">
                  <div className="bg-white w-12 h-12 rounded-2xl flex items-center justify-center text-brand-red mb-6 shadow-sm group-hover:bg-brand-red group-hover:text-white transition-all">
                    {info.icon}
                  </div>
                  <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-2">{info.label}</h3>
                  <p className="font-black text-brand-dark leading-tight mb-6">{info.value}</p>
                  <button className="text-sm font-black text-brand-red uppercase tracking-tighter flex items-center gap-2 group/btn cursor-pointer">
                    {info.action}
                    <ChevronRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                  </button>
                </div>
              ))}
              <div className="p-8 bg-brand-dark rounded-[2.5rem] text-white overflow-hidden relative group cursor-pointer hover:shadow-2xl transition-all">
                <div className="absolute top-0 right-0 p-8 opacity-20 transition-transform group-hover:scale-110">
                  <MessageCircle className="w-20 h-20" />
                </div>
                <h3 className="text-xs font-black text-white/50 uppercase tracking-widest mb-2">Social Hub</h3>
                <p className="font-black text-xl leading-tight mb-4">Follow us for daily deals & updates!</p>
                <div className="flex gap-3">
                   <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center hover:bg-brand-red transition-colors cursor-pointer text-white">
                      <Facebook className="w-4 h-4" />
                   </div>
                   <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center hover:bg-brand-red transition-colors cursor-pointer text-white">
                      <Instagram className="w-4 h-4" />
                   </div>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="bg-white p-10 rounded-[3rem] border border-gray-100 shadow-xl shadow-gray-100">
               <h2 className="text-2xl font-black text-brand-dark mb-8 uppercase tracking-tight">Send us a Message</h2>
               <form className="flex flex-col gap-6">
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <div className="flex flex-col gap-2">
                     <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-4">Full Name</label>
                     <input type="text" className="bg-gray-50 border border-gray-100 rounded-2xl px-6 py-4 outline-none focus:border-brand-red transition-all font-medium" placeholder="John Doe" />
                   </div>
                   <div className="flex flex-col gap-2">
                     <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-4">Email Address</label>
                     <input type="email" className="bg-gray-50 border border-gray-100 rounded-2xl px-6 py-4 outline-none focus:border-brand-red transition-all font-medium" placeholder="john@example.com" />
                   </div>
                 </div>
                 <div className="flex flex-col gap-2">
                   <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-4">Subject</label>
                   <input type="text" className="bg-gray-50 border border-gray-100 rounded-2xl px-6 py-4 outline-none focus:border-brand-red transition-all font-medium" placeholder="Bulk Order Inquiry" />
                 </div>
                 <div className="flex flex-col gap-2">
                   <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-4">Your Message</label>
                   <textarea rows={4} className="bg-gray-50 border border-gray-100 rounded-2xl px-6 py-4 outline-none focus:border-brand-red transition-all font-medium resize-none" placeholder="Tell us what you're looking for..." />
                 </div>
                 <button className="bg-brand-red text-white py-5 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-brand-dark shadow-xl shadow-brand-red/10 transition-all flex items-center justify-center gap-3 cursor-pointer mt-4">
                   <Send className="w-5 h-5" />
                   Send Message
                 </button>
               </form>
            </div>
          </div>

          {/* Sidebar: Hours & Map */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <div className="bg-brand-dark rounded-[3rem] p-10 text-white shadow-2xl">
              <div className="flex items-center gap-3 mb-8">
                <div className="bg-white/10 p-3 rounded-2xl">
                   <Clock className="w-6 h-6 text-brand-yellow" />
                </div>
                <div>
                  <h3 className="text-lg font-black uppercase tracking-tight">Opening Hours</h3>
                  <p className="text-xs text-white/50 font-bold uppercase tracking-widest">When to find us</p>
                </div>
              </div>
              <ul className="flex flex-col gap-6">
                {openingHours.map((row, i) => (
                  <li key={i} className={`flex justify-between items-center pb-6 border-b border-white/10 last:border-0 last:pb-0 ${row.isHoliday ? 'text-brand-yellow' : ''}`}>
                    <span className="font-bold text-sm uppercase tracking-wide">{row.day}</span>
                    <span className="font-black text-sm">{row.hours}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-10 p-6 bg-white/5 rounded-3xl border border-white/10 flex gap-4 items-center">
                 <div className="bg-brand-red w-3 h-3 rounded-full animate-pulse" />
                 <p className="text-sm font-medium italic text-white/80 leading-tight">Hours might differ on specific public holidays. Please call ahead.</p>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="bg-gray-200 rounded-[3rem] aspect-[4/3] relative overflow-hidden shadow-2xl group border-4 border-white">
               <img 
                 src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=800&auto=format&fit=crop" 
                 alt="Store Location" 
                 className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                 referrerPolicy="no-referrer"
               />
               <div className="absolute inset-0 bg-brand-dark/20 flex flex-col items-center justify-center text-center p-8">
                  <div className="bg-brand-red w-16 h-16 rounded-full flex items-center justify-center text-white mb-4 animate-bounce shadow-2xl">
                    <MapPin className="w-8 h-8" />
                  </div>
                  <h4 className="text-white font-black text-xl uppercase tracking-tight mb-2 drop-shadow-lg">Visit Target Cash & Carry</h4>
                  <p className="text-white font-bold text-sm shadow-black drop-shadow-md">Phoenix Industrial, Durban</p>
                  <button className="mt-6 bg-white text-brand-dark px-8 py-3 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-brand-red hover:text-white transition-all cursor-pointer">
                    Open in Google Maps
                  </button>
               </div>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}

// Fixed missing icon imports
import { ChevronRight, Facebook, Instagram } from 'lucide-react';
