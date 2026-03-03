import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { SlidersHorizontal, X, ChevronDown } from 'lucide-react';
import ProductCard from '../components/common/ProductCard';
import { products, filterOptions } from '../data/products';

export default function ProductListing() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [sortBy, setSortBy] = useState('featured');

  // Get filter values from URL
  const category = searchParams.get('category');
  const filter = searchParams.get('filter');
  const selectedSizes = searchParams.getAll('size');
  const selectedColors = searchParams.getAll('color');
  const selectedOccasion = searchParams.get('occasion');
  const priceRange = searchParams.get('price');

  // Filter products
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Filter by category
    if (category) {
      result = result.filter(p => p.category === category);
    }

    // Filter by new arrivals
    if (filter === 'new') {
      result = result.filter(p => p.newArrival);
    }

    // Filter by size
    if (selectedSizes.length > 0) {
      result = result.filter(p => 
        p.sizes.some(s => selectedSizes.includes(s))
      );
    }

    // Filter by color
    if (selectedColors.length > 0) {
      result = result.filter(p =>
        p.colors.some(c => selectedColors.includes(c))
      );
    }

    // Filter by occasion
    if (selectedOccasion) {
      result = result.filter(p => p.occasion === selectedOccasion);
    }

    // Filter by price range
    if (priceRange) {
      const range = filterOptions.priceRanges.find(r => r.label === priceRange);
      if (range) {
        result = result.filter(p => p.price >= range.min && p.price < range.max);
      }
    }

    // Sort
    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        result.sort((a, b) => (b.newArrival ? 1 : 0) - (a.newArrival ? 1 : 0));
        break;
      default:
        result.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    }

    return result;
  }, [category, filter, selectedSizes, selectedColors, selectedOccasion, priceRange, sortBy]);

  // Update filters
  const updateFilter = (key, value) => {
    const newParams = new URLSearchParams(searchParams);
    if (value) {
      newParams.set(key, value);
    } else {
      newParams.delete(key);
    }
    setSearchParams(newParams);
  };

  const toggleArrayFilter = (key, value) => {
    const newParams = new URLSearchParams(searchParams);
    const current = newParams.getAll(key);
    if (current.includes(value)) {
      newParams.delete(key);
      current.filter(v => v !== value).forEach(v => newParams.append(key, v));
    } else {
      newParams.append(key, value);
    }
    setSearchParams(newParams);
  };

  const clearFilters = () => {
    setSearchParams({});
  };

  const hasActiveFilters = category || filter || selectedSizes.length > 0 || 
    selectedColors.length > 0 || selectedOccasion || priceRange;

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0
    }).format(price);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-obsidian pt-32 pb-20"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-12">
          <h1 className="font-serif text-4xl md:text-5xl text-pearl mb-4">
            {category || 'All Collections'}
          </h1>
          <p className="text-pearl/60">
            {filteredProducts.length} pieces
          </p>
        </div>

        {/* Filters & Sort Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 pb-8 border-b border-white/5">
          <button
            onClick={() => setIsFilterOpen(true)}
            className="flex items-center gap-2 text-pearl/80 hover:text-champagne transition-colors"
          >
            <SlidersHorizontal size={18} />
            <span className="text-sm tracking-wide">Filters</span>
            {hasActiveFilters && (
              <span className="w-2 h-2 bg-champagne rounded-full" />
            )}
          </button>

          <div className="flex items-center gap-4">
            <span className="text-pearl/60 text-sm">Sort by:</span>
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="appearance-none bg-transparent text-pearl pr-8 pb-1 border-b border-white/20 focus:border-champagne outline-none cursor-pointer"
              >
                <option value="featured">Featured</option>
                <option value="newest">Newest</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
              <ChevronDown size={14} className="absolute right-0 top-1 text-pearl/60 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Active Filters */}
        {hasActiveFilters && (
          <div className="flex flex-wrap gap-2 mb-8">
            {category && (
              <button
                onClick={() => updateFilter('category', null)}
                className="px-4 py-2 bg-smoke rounded-full text-pearl/80 text-sm flex items-center gap-2 hover:bg-champagne/20"
              >
                {category}
                <X size={14} />
              </button>
            )}
            {filter === 'new' && (
              <button
                onClick={() => updateFilter('filter', null)}
                className="px-4 py-2 bg-smoke rounded-full text-pearl/80 text-sm flex items-center gap-2 hover:bg-champagne/20"
              >
                New Arrivals
                <X size={14} />
              </button>
            )}
            {selectedSizes.map(size => (
              <button
                key={size}
                onClick={() => toggleArrayFilter('size', size)}
                className="px-4 py-2 bg-smoke rounded-full text-pearl/80 text-sm flex items-center gap-2 hover:bg-champagne/20"
              >
                {size}
                <X size={14} />
              </button>
            ))}
            {selectedColors.map(color => (
              <button
                key={color}
                onClick={() => toggleArrayFilter('color', color)}
                className="px-4 py-2 bg-smoke rounded-full text-pearl/80 text-sm flex items-center gap-2 hover:bg-champagne/20"
              >
                {color}
                <X size={14} />
              </button>
            ))}
            <button
              onClick={clearFilters}
              className="px-4 py-2 text-champagne text-sm hover:underline"
            >
              Clear all
            </button>
          </div>
        )}

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-pearl/60 mb-6">No products found matching your criteria</p>
            <button
              onClick={clearFilters}
              className="btn-outline"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>

      {/* Filter Drawer */}
      {isFilterOpen && (
        <>
          <div
            className="fixed inset-0 bg-obsidian/80 backdrop-blur-sm z-50"
            onClick={() => setIsFilterOpen(false)}
          />
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed top-0 left-0 h-full w-full max-w-md bg-charcoal z-50 overflow-y-auto"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-8">
                <h2 className="font-serif text-xl text-pearl">Filters</h2>
                <button
                  onClick={() => setIsFilterOpen(false)}
                  className="text-pearl/60 hover:text-pearl"
                >
                  <X size={24} />
                </button>
              </div>

              {/* Size Filter */}
              <div className="mb-8">
                <h3 className="text-sm tracking-[0.2em] text-pearl/60 uppercase mb-4">Size</h3>
                <div className="flex flex-wrap gap-2">
                  {filterOptions.sizes.map(size => (
                    <button
                      key={size}
                      onClick={() => toggleArrayFilter('size', size)}
                      className={`px-4 py-2 border ${
                        selectedSizes.includes(size)
                          ? 'border-champagne text-champagne bg-champagne/10'
                          : 'border-white/20 text-pearl/80 hover:border-pearl/40'
                      } transition-colors`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Color Filter */}
              <div className="mb-8">
                <h3 className="text-sm tracking-[0.2em] text-pearl/60 uppercase mb-4">Color</h3>
                <div className="flex flex-wrap gap-2">
                  {filterOptions.colors.map(color => (
                    <button
                      key={color}
                      onClick={() => toggleArrayFilter('color', color)}
                      className={`px-4 py-2 border ${
                        selectedColors.includes(color)
                          ? 'border-champagne text-champagne bg-champagne/10'
                          : 'border-white/20 text-pearl/80 hover:border-pearl/40'
                      } transition-colors`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>

              {/* Occasion Filter */}
              <div className="mb-8">
                <h3 className="text-sm tracking-[0.2em] text-pearl/60 uppercase mb-4">Occasion</h3>
                <div className="flex flex-wrap gap-2">
                  {filterOptions.occasions.map(occasion => (
                    <button
                      key={occasion}
                      onClick={() => updateFilter('occasion', selectedOccasion === occasion ? null : occasion)}
                      className={`px-4 py-2 border ${
                        selectedOccasion === occasion
                          ? 'border-champagne text-champagne bg-champagne/10'
                          : 'border-white/20 text-pearl/80 hover:border-pearl/40'
                      } transition-colors`}
                    >
                      {occasion}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Filter */}
              <div className="mb-8">
                <h3 className="text-sm tracking-[0.2em] text-pearl/60 uppercase mb-4">Price Range</h3>
                <div className="space-y-2">
                  {filterOptions.priceRanges.map(range => (
                    <button
                      key={range.label}
                      onClick={() => updateFilter('price', priceRange === range.label ? null : range.label)}
                      className={`w-full text-left px-4 py-3 border ${
                        priceRange === range.label
                          ? 'border-champagne text-champagne bg-champagne/10'
                          : 'border-white/20 text-pearl/80 hover:border-pearl/40'
                      } transition-colors`}
                    >
                      {range.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Apply Button */}
              <button
                onClick={() => setIsFilterOpen(false)}
                className="btn-primary w-full"
              >
                Apply Filters
              </button>
            </div>
          </motion.div>
        </>
      )}
    </motion.div>
  );
}

