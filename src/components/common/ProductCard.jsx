import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Eye } from 'lucide-react';
import { useState } from 'react';
import { useCart } from '../../context/CartContext';
import { motion } from 'framer-motion';

export default function ProductCard({ product, index = 0 }) {
  const [isHovered, setIsHovered] = useState(false);
  const { addToCart, toggleWishlist, isInWishlist } = useCart();
  const isWishlisted = isInWishlist(product.id);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0
    }).format(price);
  };

  const handleQuickAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, product.sizes[0], product.colors[0]);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Link
        to={`/product/${product.id}`}
        className="group block"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Image Container */}
        <div className="relative aspect-[3/4] overflow-hidden bg-smoke mb-4">
          <img
            src={product.images[0]}
            alt={product.name}
            className={`w-full h-full object-cover transition-transform duration-700 ${
              isHovered ? 'scale-110' : 'scale-100'
            }`}
          />
          
          {/* Badges */}
          <div className="absolute top-4 left-4 flex flex-col gap-2">
            {product.newArrival && (
              <span className="px-3 py-1 bg-champagne text-obsidian text-[10px] font-bold tracking-wider">
                NEW
              </span>
            )}
            {product.featured && (
              <span className="px-3 py-1 bg-pearl/90 text-obsidian text-[10px] font-bold tracking-wider">
                FEATURED
              </span>
            )}
          </div>

          {/* Wishlist Button */}
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleWishlist(product);
            }}
            className={`absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
              isWishlisted
                ? 'bg-champagne text-obsidian'
                : 'bg-pearl/10 text-pearl hover:bg-pearl/20'
            }`}
          >
            <Heart size={18} fill={isWishlisted ? 'currentColor' : 'none'} />
          </button>

          {/* Quick Actions Overlay */}
          <div
            className={`absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-obsidian/90 to-transparent transition-all duration-300 ${
              isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            <div className="flex gap-2">
              <button
                onClick={handleQuickAdd}
                className="flex-1 btn-primary text-xs py-3 flex items-center justify-center gap-2"
              >
                <ShoppingBag size={16} />
                Quick Add
              </button>
              <Link
                to={`/product/${product.id}`}
                onClick={(e) => e.stopPropagation()}
                className="w-12 h-12 flex items-center justify-center bg-pearl/10 hover:bg-pearl/20 text-pearl transition-colors"
              >
                <Eye size={18} />
              </Link>
            </div>
          </div>
        </div>

        {/* Product Info */}
        <div className="space-y-2">
          <h3 className="text-pearl font-medium tracking-wide text-sm group-hover:text-champagne transition-colors">
            {product.name}
          </h3>
          <p className="text-pearl/60 text-xs">
            {product.colors.slice(0, 2).join(' / ')}
          </p>
          <p className="text-champagne font-medium">
            {formatPrice(product.price)}
          </p>
        </div>
      </Link>
    </motion.div>
  );
}

