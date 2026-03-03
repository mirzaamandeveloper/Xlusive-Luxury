import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { categories } from '../../data/products';

export default function CuratedCollections() {
  return (
    <section className="section-spacing bg-charcoal">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-champagne text-sm tracking-[0.3em] uppercase mb-2"
          >
            Discover
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-4xl md:text-5xl text-pearl"
          >
            Curated Collections
          </motion.h2>
        </div>

        {/* Collections Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`relative group overflow-hidden ${
                index === 0 ? 'md:row-span-2 md:aspect-auto aspect-[4/3]' : 'aspect-[4/3]'
              }`}
            >
              <img
                src={category.image}
                alt={category.name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-obsidian/20 to-transparent" />
              
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <h3 className="font-serif text-3xl md:text-4xl text-pearl mb-2">
                  {category.name}
                </h3>
                <p className="text-pearl/60 mb-4">
                  Explore our exclusive selection
                </p>
                <Link
                  to={`/products?category=${category.name}`}
                  className="inline-flex items-center gap-2 text-champagne text-sm tracking-[0.2em] group-hover:gap-4 transition-all"
                >
                  SHOP NOW
                  <span className="text-lg">→</span>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Featured Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 relative aspect-[21/9] overflow-hidden"
        >
          <img
            src="https://images.unsplash.com/photo-1558171813-4c088753af8f?w=1920&q=80"
            alt="Bridal Collection"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-obsidian/60" />
          <div className="relative h-full max-w-7xl mx-auto px-6 flex items-center justify-center text-center">
            <div>
              <p className="text-champagne text-sm tracking-[0.3em] uppercase mb-4">
                Bridal Couture
              </p>
              <h3 className="font-serif text-4xl md:text-6xl text-pearl mb-6">
                For Your Special Day
              </h3>
              <Link
                to="/products?category=Bridal"
                className="btn-primary"
              >
                View Bridal Collection
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

