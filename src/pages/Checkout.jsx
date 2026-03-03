import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, Check, CreditCard, Truck, Package, CheckCircle } from 'lucide-react';
import { useCart } from '../context/CartContext';

const steps = [
  { id: 1, name: 'Shipping', icon: Truck },
  { id: 2, name: 'Payment', icon: CreditCard },
  { id: 3, name: 'Confirmation', icon: CheckCircle },
];

export default function Checkout() {
  const { cart, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'United States',
    phone: '',
    cardNumber: '',
    cardName: '',
    expiry: '',
    cvv: '',
  });
  const [isProcessing, setIsProcessing] = useState(false);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0
    }).format(price);
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleShippingSubmit = (e) => {
    e.preventDefault();
    setCurrentStep(2);
  };

  const handlePaymentSubmit = (e) => {
    e.preventDefault();
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setCurrentStep(3);
      clearCart();
    }, 2000);
  };

  if (cart.length === 0 && currentStep !== 3) {
    return (
      <div className="min-h-screen bg-obsidian pt-32 flex items-center justify-center">
        <div className="text-center">
          <Package size={64} className="text-pearl/20 mx-auto mb-6" />
          <h1 className="font-serif text-3xl text-pearl mb-4">Your bag is empty</h1>
          <p className="text-pearl/60 mb-6">Add some items to continue to checkout</p>
          <Link to="/products" className="btn-primary">
            Start Shopping
          </Link>
        </div>
      </div>
    );
  }

  const shippingCost = cartTotal > 2000 ? 0 : 25;
  const tax = cartTotal * 0.08;
  const total = cartTotal + shippingCost + tax;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-obsidian pt-32 pb-20"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Back Button */}
        {currentStep < 3 && (
          <button
            onClick={() => currentStep === 1 ? navigate(-1) : setCurrentStep(currentStep - 1)}
            className="flex items-center gap-2 text-pearl/60 hover:text-pearl transition-colors mb-8"
          >
            <ChevronLeft size={20} />
            <span>Back</span>
          </button>
        )}

        {/* Progress Steps */}
        <div className="flex items-center justify-center gap-4 mb-16">
          {steps.map((step, index) => (
            <div key={step.id} className="flex items-center">
              <div className="flex flex-col items-center">
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${
                    currentStep > step.id
                      ? 'bg-champagne text-obsidian'
                      : currentStep === step.id
                      ? 'bg-champagne/20 border-2 border-champagne text-champagne'
                      : 'bg-smoke text-pearl/40'
                  }`}
                >
                  {currentStep > step.id ? <Check size={20} /> : <step.icon size={20} />}
                </div>
                <span className={`mt-2 text-sm ${
                  currentStep >= step.id ? 'text-pearl' : 'text-pearl/40'
                }`}>
                  {step.name}
                </span>
              </div>
              {index < steps.length - 1 && (
                <div className={`w-20 h-px mx-4 ${
                  currentStep > step.id ? 'bg-champagne' : 'bg-white/10'
                }`} />
              )}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Form */}
          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              {/* Shipping Step */}
              {currentStep === 1 && (
                <motion.form
                  key="shipping"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  onSubmit={handleShippingSubmit}
                  className="space-y-8"
                >
                  <div>
                    <h2 className="font-serif text-2xl text-pearl mb-6">Shipping Information</h2>
                    <div className="space-y-6">
                      <div>
                        <label className="block text-sm text-pearl/60 mb-2">Email</label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                          className="w-full bg-smoke border border-white/10 px-4 py-3 text-pearl focus:border-champagne outline-none transition-colors"
                          placeholder="your@email.com"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm text-pearl/60 mb-2">First Name</label>
                          <input
                            type="text"
                            name="firstName"
                            value={formData.firstName}
                            onChange={handleInputChange}
                            required
                            className="w-full bg-smoke border border-white/10 px-4 py-3 text-pearl focus:border-champagne outline-none transition-colors"
                          />
                        </div>
                        <div>
                          <label className="block text-sm text-pearl/60 mb-2">Last Name</label>
                          <input
                            type="text"
                            name="lastName"
                            value={formData.lastName}
                            onChange={handleInputChange}
                            required
                            className="w-full bg-smoke border border-white/10 px-4 py-3 text-pearl focus:border-champagne outline-none transition-colors"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm text-pearl/60 mb-2">Address</label>
                        <input
                          type="text"
                          name="address"
                          value={formData.address}
                          onChange={handleInputChange}
                          required
                          className="w-full bg-smoke border border-white/10 px-4 py-3 text-pearl focus:border-champagne outline-none transition-colors"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm text-pearl/60 mb-2">City</label>
                          <input
                            type="text"
                            name="city"
                            value={formData.city}
                            onChange={handleInputChange}
                            required
                            className="w-full bg-smoke border border-white/10 px-4 py-3 text-pearl focus:border-champagne outline-none transition-colors"
                          />
                        </div>
                        <div>
                          <label className="block text-sm text-pearl/60 mb-2">State</label>
                          <input
                            type="text"
                            name="state"
                            value={formData.state}
                            onChange={handleInputChange}
                            required
                            className="w-full bg-smoke border border-white/10 px-4 py-3 text-pearl focus:border-champagne outline-none transition-colors"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm text-pearl/60 mb-2">ZIP Code</label>
                          <input
                            type="text"
                            name="zipCode"
                            value={formData.zipCode}
                            onChange={handleInputChange}
                            required
                            className="w-full bg-smoke border border-white/10 px-4 py-3 text-pearl focus:border-champagne outline-none transition-colors"
                          />
                        </div>
                        <div>
                          <label className="block text-sm text-pearl/60 mb-2">Phone</label>
                          <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleInputChange}
                            required
                            className="w-full bg-smoke border border-white/10 px-4 py-3 text-pearl focus:border-champagne outline-none transition-colors"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                  <button type="submit" className="btn-primary w-full">
                    Continue to Payment
                  </button>
                </motion.form>
              )}

              {/* Payment Step */}
              {currentStep === 2 && (
                <motion.form
                  key="payment"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  onSubmit={handlePaymentSubmit}
                  className="space-y-8"
                >
                  <div>
                    <h2 className="font-serif text-2xl text-pearl mb-6">Payment Details</h2>
                    <div className="space-y-6">
                      <div>
                        <label className="block text-sm text-pearl/60 mb-2">Card Number</label>
                        <input
                          type="text"
                          name="cardNumber"
                          value={formData.cardNumber}
                          onChange={handleInputChange}
                          required
                          className="w-full bg-smoke border border-white/10 px-4 py-3 text-pearl focus:border-champagne outline-none transition-colors"
                          placeholder="1234 5678 9012 3456"
                        />
                      </div>
                      <div>
                        <label className="block text-sm text-pearl/60 mb-2">Name on Card</label>
                        <input
                          type="text"
                          name="cardName"
                          value={formData.cardName}
                          onChange={handleInputChange}
                          required
                          className="w-full bg-smoke border border-white/10 px-4 py-3 text-pearl focus:border-champagne outline-none transition-colors"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm text-pearl/60 mb-2">Expiry Date</label>
                          <input
                            type="text"
                            name="expiry"
                            value={formData.expiry}
                            onChange={handleInputChange}
                            required
                            className="w-full bg-smoke border border-white/10 px-4 py-3 text-pearl focus:border-champagne outline-none transition-colors"
                            placeholder="MM/YY"
                          />
                        </div>
                        <div>
                          <label className="block text-sm text-pearl/60 mb-2">CVV</label>
                          <input
                            type="text"
                            name="cvv"
                            value={formData.cvv}
                            onChange={handleInputChange}
                            required
                            className="w-full bg-smoke border border-white/10 px-4 py-3 text-pearl focus:border-champagne outline-none transition-colors"
                            placeholder="123"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                  <button
                    type="submit"
                    disabled={isProcessing}
                    className="btn-primary w-full flex items-center justify-center gap-2"
                  >
                    {isProcessing ? (
                      <>
                        <div className="w-5 h-5 border-2 border-obsidian/30 border-t-obsidian rounded-full animate-spin" />
                        Processing...
                      </>
                    ) : (
                      <>Place Order - {formatPrice(total)}</>
                    )}
                  </button>
                </motion.form>
              )}

              {/* Confirmation Step */}
              {currentStep === 3 && (
                <motion.div
                  key="confirmation"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-20 h-20 bg-champagne rounded-full flex items-center justify-center mx-auto mb-6">
                    <Check size={40} className="text-obsidian" />
                  </div>
                  <h2 className="font-serif text-3xl text-pearl mb-4">Order Confirmed</h2>
                  <p className="text-pearl/60 mb-8">
                    Thank you for your order. A confirmation email has been sent to {formData.email}
                  </p>
                  <div className="bg-smoke p-6 max-w-md mx-auto mb-8">
                    <p className="text-pearl/60 text-sm mb-2">Order Number</p>
                    <p className="text-champagne text-xl font-medium">XL-{Math.random().toString(36).substr(2, 9).toUpperCase()}</p>
                  </div>
                  <Link to="/products" className="btn-primary">
                    Continue Shopping
                  </Link>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Order Summary */}
          {currentStep < 3 && (
            <div className="lg:col-span-1">
              <div className="bg-smoke p-6 sticky top-32">
                <h3 className="font-serif text-xl text-pearl mb-6">Order Summary</h3>
                
                {/* Cart Items */}
                <div className="space-y-4 mb-6 max-h-64 overflow-y-auto">
                  {cart.map((item) => (
                    <div key={`${item.id}-${item.size}-${item.color}`} className="flex gap-4">
                      <div className="w-16 h-20 bg-charcoal flex-shrink-0">
                        <img
                          src={item.images[0]}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <p className="text-pearl text-sm">{item.name}</p>
                        <p className="text-pearl/50 text-xs">{item.size} / {item.color} × {item.quantity}</p>
                        <p className="text-champagne text-sm">{formatPrice(item.price * item.quantity)}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Totals */}
                <div className="border-t border-white/10 pt-4 space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-pearl/60">Subtotal</span>
                    <span className="text-pearl">{formatPrice(cartTotal)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-pearl/60">Shipping</span>
                    <span className="text-pearl">
                      {shippingCost === 0 ? 'Complimentary' : formatPrice(shippingCost)}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-pearl/60">Tax</span>
                    <span className="text-pearl">{formatPrice(tax)}</span>
                  </div>
                  <div className="flex justify-between pt-3 border-t border-white/10">
                    <span className="text-pearl font-medium">Total</span>
                    <span className="text-champagne font-medium">{formatPrice(total)}</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

