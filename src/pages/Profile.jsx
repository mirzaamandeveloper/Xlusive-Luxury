import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Package, Heart, Ruler, Trash2, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { products } from '../data/products';

const tabs = [
  { id: 'orders', name: 'Order History', icon: Package },
  { id: 'wishlist', name: 'Wishlist', icon: Heart },
  { id: 'measurements', name: 'Saved Measurements', icon: Ruler },
];

// Mock order data
const mockOrders = [
  {
    id: 'XL-2024-001',
    date: '2024-01-15',
    status: 'Delivered',
    total: 2450,
    items: [
      { name: 'Midnight Silk Gown', size: 'M', color: 'Champagne', quantity: 1, price: 2450 }
    ]
  },
  {
    id: 'XL-2024-002',
    date: '2024-01-28',
    status: 'Processing',
    total: 1890,
    items: [
      { name: 'Champagne Cascade Dress', size: 'S', color: 'Rose Gold', quantity: 1, price: 1890 }
    ]
  }
];

export default function Profile() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || 'orders';
  const { wishlist, removeFromCart, addToCart } = useCart();
  const [measurements, setMeasurements] = useState({
    bust: '34',
    waist: '26',
    hips: '38',
    height: '5\'6"',
    dressSize: 'S'
  });

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0
    }).format(price);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Delivered': return 'text-green-400';
      case 'Processing': return 'text-champagne';
      case 'Shipped': return 'text-blue-400';
      default: return 'text-pearl/60';
    }
  };

  const handleMoveToCart = (product) => {
    addToCart(product, product.sizes[0], product.colors[0]);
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
          <h1 className="font-serif text-4xl text-pearl mb-2">My Account</h1>
          <p className="text-pearl/60">Welcome back</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-smoke p-6">
              <div className="mb-8 text-center">
                <div className="w-20 h-20 bg-champagne/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-champagne text-2xl font-serif">JD</span>
                </div>
                <h3 className="text-pearl font-medium">Jane Doe</h3>
                <p className="text-pearl/60 text-sm">jane@example.com</p>
              </div>
              
              <nav className="space-y-2">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setSearchParams({ tab: tab.id })}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded transition-colors ${
                      activeTab === tab.id
                        ? 'bg-champagne/10 text-champagne'
                        : 'text-pearl/60 hover:text-pearl hover:bg-white/5'
                    }`}
                  >
                    <tab.icon size={18} />
                    <span className="text-sm tracking-wide">{tab.name}</span>
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* Content */}
          <div className="lg:col-span-3">
            {/* Order History */}
            {activeTab === 'orders' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                <h2 className="font-serif text-2xl text-pearl">Order History</h2>
                
                {mockOrders.length > 0 ? (
                  <div className="space-y-4">
                    {mockOrders.map((order) => (
                      <div key={order.id} className="bg-smoke p-6">
                        <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                          <div>
                            <p className="text-champagne font-medium">{order.id}</p>
                            <p className="text-pearl/60 text-sm">{order.date}</p>
                          </div>
                          <div className="text-right">
                            <p className={`font-medium ${getStatusColor(order.status)}`}>
                              {order.status}
                            </p>
                            <p className="text-pearl">{formatPrice(order.total)}</p>
                          </div>
                        </div>
                        <div className="border-t border-white/5 pt-4">
                          {order.items.map((item, index) => (
                            <div key={index} className="flex justify-between text-sm py-2">
                              <span className="text-pearl/80">
                                {item.name} - {item.size} / {item.color} × {item.quantity}
                              </span>
                              <span className="text-pearl">{formatPrice(item.price)}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12 bg-smoke">
                    <Package size={48} className="text-pearl/20 mx-auto mb-4" />
                    <p className="text-pearl/60">No orders yet</p>
                  </div>
                )}
              </motion.div>
            )}

            {/* Wishlist */}
            {activeTab === 'wishlist' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                <h2 className="font-serif text-2xl text-pearl">Wishlist</h2>
                
                {wishlist.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {wishlist.map((item) => (
                      <div key={item.id} className="bg-smoke p-4 flex gap-4">
                        <div className="w-24 h-32 bg-charcoal flex-shrink-0">
                          <img
                            src={item.images[0]}
                            alt={item.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1 flex flex-col justify-between">
                          <div>
                            <h3 className="text-pearl font-medium">{item.name}</h3>
                            <p className="text-pearl/60 text-sm">{item.colors[0]}</p>
                          </div>
                          <div className="flex items-center justify-between">
                            <p className="text-champagne">{formatPrice(item.price)}</p>
                            <div className="flex gap-2">
                              <button
                                onClick={() => handleMoveToCart(item)}
                                className="p-2 text-pearl/60 hover:text-champagne transition-colors"
                                title="Add to Bag"
                              >
                                <ShoppingBag size={18} />
                              </button>
                              <button
                                onClick={() => removeFromCart(item.id, item.sizes[0], item.colors[0])}
                                className="p-2 text-pearl/60 hover:text-red-400 transition-colors"
                                title="Remove"
                              >
                                <Trash2 size={18} />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12 bg-smoke">
                    <Heart size={48} className="text-pearl/20 mx-auto mb-4" />
                    <p className="text-pearl/60 mb-4">Your wishlist is empty</p>
                    <a href="/products" className="btn-outline inline-block">
                      Browse Collection
                    </a>
                  </div>
                )}
              </motion.div>
            )}

            {/* Measurements */}
            {activeTab === 'measurements' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                <h2 className="font-serif text-2xl text-pearl">Saved Measurements</h2>
                
                <div className="bg-smoke p-6">
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-8">
                    {Object.entries(measurements).map(([key, value]) => (
                      <div key={key}>
                        <label className="block text-sm text-pearl/60 mb-2 capitalize">
                          {key.replace(/([A-Z])/g, ' $1').trim()}
                        </label>
                        <input
                          type="text"
                          value={value}
                          onChange={(e) => setMeasurements({ ...measurements, [key]: e.target.value })}
                          className="w-full bg-charcoal border border-white/10 px-4 py-3 text-pearl focus:border-champagne outline-none transition-colors"
                        />
                      </div>
                    ))}
                  </div>
                  
                  <div className="flex gap-4">
                    <button className="btn-primary">
                      Save Measurements
                    </button>
                    <button className="btn-outline">
                      Reset
                    </button>
                  </div>
                </div>

                <div className="bg-smoke p-6">
                  <h3 className="text-pearl font-medium mb-4">Size Recommendation</h3>
                  <p className="text-pearl/60">
                    Based on your measurements, we recommend size <span className="text-champagne font-medium">{measurements.dressSize}</span> for most of our dresses.
                  </p>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

