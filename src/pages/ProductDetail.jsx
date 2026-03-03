import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, ShoppingBag, ChevronLeft, ChevronRight, ZoomIn, Check } from 'lucide-react';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import ProductCard from '../components/common/ProductCard';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, toggleWishlist, isInWishlist, setIsCartOpen } = useCart();
  
  const product = products.find(p => p.id === parseInt(id));
  const relatedProducts = products.filter(p => 
    p.category === product?.category && p.id !== product?.id
  ).slice(0, 4);

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [showZoom, setShowZoom] = useState(false);
  const [showSizeGuide, setShowSizeGuide] = useState(false);
  const [isAdding, setIsAdding] = useState(false);

  if (!product) {
    return (
      <div className="min-h-screen bg-obsidian pt-32 flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-serif text-3xl text-pearl mb-4">Product Not Found</h1>
          <Link to="/products" className="btn-primary">
            Browse Collection
          </Link>
        </div>
      </div>
    );
  }

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0
    }).format(price);
  };

  const handleAddToCart = () => {
    if (!selectedSize || !selectedColor) {
      return;
    }
    setIsAdding(true);
    addToCart(product, selectedSize, selectedColor);
    setTimeout(() => {
      setIsAdding(false);
      setIsCartOpen(true);
    }, 500);
  };

  const isWishlisted = isInWishlist(product.id);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-obsidian pt-32 pb-20"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-pearl/60 mb-8">
          <Link to="/" className="hover:text-pearl transition-colors">Home</Link>
          <span>/</span>
          <Link to="/products" className="hover:text-pearl transition-colors">Collections</Link>
          <span>/</span>
          <Link to={`/products?category=${product.category}`} className="hover:text-pearl transition-colors">
            {product.category}
          </Link>
          <span>/</span>
          <span className="text-pearl">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image Gallery */}
          <div className="space-y-4">
            <div className="relative aspect-[3/4] bg-smoke overflow-hidden group">
              <img
                src={product.images[selectedImage]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              
              {/* Image Navigation */}
              <button
                onClick={() => setSelectedImage(prev => prev === 0 ? product.images.length - 1 : prev - 1)}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-pearl/10 hover:bg-pearl/20 flex items-center justify-center text-pearl transition-colors opacity-0 group-hover:opacity-100"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={() => setSelectedImage(prev => (prev + 1) % product.images.length)}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-pearl/10 hover:bg-pearl/20 flex items-center justify-center text-pearl transition-colors opacity-0 group-hover:opacity-100"
              >
                <ChevronRight size={20} />
              </button>

              {/* Zoom Button */}
              <button
                onClick={() => setShowZoom(true)}
                className="absolute bottom-4 right-4 w-10 h-10 bg-pearl/10 hover:bg-pearl/20 flex items-center justify-center text-pearl transition-colors"
              >
                <ZoomIn size={20} />
              </button>

              {/* Badges */}
              <div className="absolute top-4 left-4 flex flex-col gap-2">
                {product.newArrival && (
                  <span className="px-3 py-1 bg-champagne text-obsidian text-[10px] font-bold tracking-wider">
                    NEW
                  </span>
                )}
              </div>
            </div>

            {/* Thumbnails */}
            <div className="flex gap-3">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`w-20 h-24 overflow-hidden ${
                    selectedImage === index ? 'ring-2 ring-champagne' : 'opacity-60'
                  }`}
                >
                  <img src={image} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="lg:sticky lg:top-32 h-fit">
            <h1 className="font-serif text-3xl md:text-4xl text-pearl mb-2">
              {product.name}
            </h1>
            <p className="text-champagne text-2xl font-medium mb-6">
              {formatPrice(product.price)}
            </p>

            <p className="text-pearl/70 leading-relaxed mb-8">
              {product.description}
            </p>

            {/* Color Selection */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm text-pearl/60">Color: {selectedColor}</span>
                <button
                  onClick={() => setShowSizeGuide(true)}
                  className="text-sm text-champagne hover:underline"
                >
                  Size Guide
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.colors.map(color => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`px-4 py-2 border ${
                      selectedColor === color
                        ? 'border-champagne text-champagne bg-champagne/10'
                        : 'border-white/20 text-pearl/80 hover:border-pearl/40'
                    } transition-colors`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            {/* Size Selection */}
            <div className="mb-8">
              <span className="text-sm text-pearl/60 block mb-3">
                Size: {selectedSize}
              </span>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map(size => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`w-12 h-12 border flex items-center justify-center ${
                      selectedSize === size
                        ? 'border-champagne text-champagne bg-champagne/10'
                        : 'border-white/20 text-pearl/80 hover:border-pearl/40'
                    } transition-colors`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-4 mb-8">
              <button
                onClick={handleAddToCart}
                disabled={!selectedSize || !selectedColor || isAdding}
                className={`flex-1 btn-primary flex items-center justify-center gap-2 ${
                  (!selectedSize || !selectedColor) ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                {isAdding ? (
                  <>
                    <Check size={20} />
                    Added to Bag
                  </>
                ) : (
                  <>
                    <ShoppingBag size={20} />
                    Add to Bag
                  </>
                )}
              </button>
              <button
                onClick={() => toggleWishlist(product)}
                className={`w-14 h-14 border flex items-center justify-center transition-colors ${
                  isWishlisted
                    ? 'border-champagne bg-champagne/10 text-champagne'
                    : 'border-white/20 text-pearl hover:border-champagne hover:text-champagne'
                }`}
              >
                <Heart size={20} fill={isWishlisted ? 'currentColor' : 'none'} />
              </button>
            </div>

            {/* Product Details */}
            <div className="border-t border-white/5 pt-6 space-y-4">
              <div className="flex justify-between text-sm">
                <span className="text-pearl/60">Category</span>
                <span className="text-pearl">{product.category}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-pearl/60">Occasion</span>
                <span className="text-pearl">{product.occasion}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-20">
            <h2 className="font-serif text-3xl text-pearl mb-8">You May Also Like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((item, index) => (
                <ProductCard key={item.id} product={item} index={index} />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Zoom Modal */}
      <AnimatePresence>
        {showZoom && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-obsidian/95 z-50 flex items-center justify-center p-8"
            onClick={() => setShowZoom(false)}
          >
            <button
              onClick={() => setShowZoom(false)}
              className="absolute top-6 right-6 text-pearl/60 hover:text-pearl"
            >
              <ChevronRight size={32} />
            </button>
            <img
              src={product.images[selectedImage]}
              alt={product.name}
              className="max-w-full max-h-full object-contain"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Size Guide Modal */}
      <AnimatePresence>
        {showSizeGuide && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-obsidian/80 backdrop-blur-sm z-50 flex items-center justify-center p-6"
            onClick={() => setShowSizeGuide(false)}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="bg-charcoal p-8 max-w-lg w-full"
              onClick={e => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-serif text-2xl text-pearl">Size Guide</h3>
                <button
                  onClick={() => setShowSizeGuide(false)}
                  className="text-pearl/60 hover:text-pearl"
                >
                  ×
                </button>
              </div>
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="text-left py-3 text-pearl/60">Size</th>
                    <th className="text-left py-3 text-pearl/60">Bust (in)</th>
                    <th className="text-left py-3 text-pearl/60">Waist (in)</th>
                    <th className="text-left py-3 text-pearl/60">Hips (in)</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { size: 'XS', bust: '32', waist: '24', hips: '34' },
                    { size: 'S', bust: '34', waist: '26', hips: '36' },
                    { size: 'M', bust: '36', waist: '28', hips: '38' },
                    { size: 'L', bust: '38', waist: '30', hips: '40' },
                    { size: 'XL', bust: '40', waist: '32', hips: '42' },
                  ].map(row => (
                    <tr key={row.size} className="border-b border-white/5">
                      <td className="py-3 text-pearl">{row.size}</td>
                      <td className="py-3 text-pearl/60">{row.bust}</td>
                      <td className="py-3 text-pearl/60">{row.waist}</td>
                      <td className="py-3 text-pearl/60">{row.hips}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

