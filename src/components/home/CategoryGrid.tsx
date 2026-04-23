import { Apple, LeafyGreen, Container, CupSoda, Cookie, Sparkles, Box } from 'lucide-react';
import { CATEGORIES } from '../../data';
import { motion } from 'motion/react';

const iconMap: Record<string, any> = {
  Apple,
  LeafyGreen,
  Container,
  CupSoda,
  Cookie,
  Sparkles,
  Box,
};

export default function CategoryGrid() {
  return (
    <section className="max-w-7xl mx-auto px-4 lg:px-8 py-12">
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4">
        {CATEGORIES.map((category, index) => {
          const Icon = iconMap[category.icon];
          return (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              viewport={{ once: true }}
              className="flex flex-col items-center group cursor-pointer"
            >
              <div className="w-full aspect-square md:w-24 md:h-24 bg-gray-50 rounded-2xl flex items-center justify-center mb-3 group-hover:bg-brand-red group-hover:text-white transition-all duration-300 border border-transparent group-hover:border-brand-red group-hover:shadow-lg group-hover:shadow-brand-red/10">
                <Icon className="w-10 h-10 stroke-[1.5]" />
              </div>
              <p className="font-bold text-sm text-brand-dark group-hover:text-brand-red transition-colors">{category.name}</p>
              <p className="text-[10px] text-gray-500 uppercase tracking-widest font-medium">{category.itemsCount} Products</p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
