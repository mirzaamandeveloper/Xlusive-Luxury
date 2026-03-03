import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import ProductCard from '../common/ProductCard';
import { products } from '../../data/products';

export default function NewArrivals() {
  const scrollRef = useRef(null);
  const newProducts = products.filter(p => p.newArrival);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = 400;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="section-spacing bg-obsidian">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex items-end justify-between mb-12">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-champagne text-sm tracking-[0.3em] uppercase mb-2"
            >
              Just Arrived
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-serif text-4xl md:text-5xl text-pearl"
            >
              New Arrivals
            </motion.h2>
          </div>
          
          <div className="hidden md:flex gap-2">
            <button
              onClick={() => scroll('left')}
              className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-pearl/60 hover:border-champagne hover:text-champagne transition-colors"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={() => scroll('right')}
              className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-pearl/60 hover:border-champagne hover:text-champagne transition-colors"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Horizontal Scroll */}
        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto scrollbar-hide pb-4 -mx-6 px-6"
          style={{ scrollSnapType: 'x mandatory' }}
        >
          {newProducts.map((product, index) => (
            <div
              key={product.id}
              className="w-[300px] flex-shrink-0"
              style={{ scrollSnapAlign: 'start' }}
            >
              <ProductCard product={product} index={index} />
            </div>
          ))}
        </div>

        {/* View All Link */}
        <div className="mt-12 text-center">
          <Link
            to="/products?filter=new"
            className="inline-flex items-center gap-2 text-pearl/60 hover:text-champagne transition-colors group"
          >
            <span className="text-sm tracking-[0.2em]">View All New Arrivals</span>
            <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}

