import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { useCart } from '@/lib/CartContext';
import { Link } from 'react-router-dom';

export default function CartDrawer() {
  const { isCartOpen, setIsCartOpen, cartItems, updateQuantity, removeFromCart, cartTotal } = useCart();

  const formatPrice = (price) => {
    return `₹${price.toLocaleString('en-IN')}`;
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-[#050505]/80 backdrop-blur-sm z-[100]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
          />

          {/* Drawer */}
          <motion.div
            className="fixed top-0 right-0 h-full w-full sm:w-[400px] md:w-[450px] bg-[#0A0A0C] border-l border-[#1A1A1D] z-[101] shadow-2xl flex flex-col"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-[#1A1A1D]">
              <div className="flex items-center gap-3">
                <ShoppingBag className="text-[#C5A059]" size={20} />
                <h2 className="font-heading text-xl italic" style={{ color: '#E4E4E7' }}>Your Cart</h2>
              </div>
              <button
                onClick={() => setIsCartOpen(false)}
                className="text-[#9C9CA5] hover:text-[#C5A059] transition-colors p-2 rounded-full hover:bg-[#C5A059]/10"
              >
                <X size={20} />
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-6 scrollbar-hide">
              {cartItems.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <div className="w-16 h-16 rounded-full bg-[#1A1A1D] flex items-center justify-center mb-4">
                    <ShoppingBag className="text-[#9C9CA5]" size={24} />
                  </div>
                  <p className="text-[#E4E4E7] font-medium mb-2">Your cart is empty</p>
                  <p className="text-[#9C9CA5] text-sm mb-6 max-w-[200px] mx-auto">
                    Looks like you haven't added any timepieces to your collection yet.
                  </p>
                  <button
                    onClick={() => setIsCartOpen(false)}
                    className="px-6 py-3 border border-[#C5A059]/30 text-[#C5A059] text-xs tracking-wider uppercase rounded-full hover:bg-[#C5A059]/10 transition-colors"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  {cartItems.map((item) => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="flex gap-4"
                    >
                      {/* Product Image */}
                      <div className="w-24 h-24 rounded-xl bg-[#050505] overflow-hidden shrink-0 border border-[#1A1A1D]">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                          style={{ filter: 'brightness(0.9)' }}
                        />
                      </div>

                      {/* Product Details */}
                      <div className="flex-1 flex flex-col justify-between py-1">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="font-heading text-sm text-[#E4E4E7] italic line-clamp-2">
                              {item.name}
                            </h3>
                            <button
                              onClick={() => removeFromCart(item.id)}
                              className="text-[#9C9CA5] hover:text-red-400 transition-colors"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                          <p className="text-[#9C9CA5] text-[10px] tracking-wider uppercase mt-1">
                            {item.collection}
                          </p>
                        </div>

                        <div className="flex items-center justify-between mt-3">
                          {/* Quantity Selector */}
                          <div className="flex items-center gap-3 bg-[#1A1A1D] rounded-full px-2 py-1">
                            <button
                              onClick={() => updateQuantity(item.id, -1)}
                              className="w-6 h-6 rounded-full flex items-center justify-center text-[#9C9CA5] hover:text-[#C5A059] hover:bg-[#C5A059]/10 transition-colors"
                            >
                              <Minus size={12} />
                            </button>
                            <span className="text-[#E4E4E7] text-xs w-3 text-center">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.id, 1)}
                              className="w-6 h-6 rounded-full flex items-center justify-center text-[#9C9CA5] hover:text-[#C5A059] hover:bg-[#C5A059]/10 transition-colors"
                            >
                              <Plus size={12} />
                            </button>
                          </div>

                          {/* Price */}
                          <p className="font-heading text-sm text-[#C5A059]">
                            {item.price}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer / Checkout */}
            {cartItems.length > 0 && (
              <div className="p-6 border-t border-[#1A1A1D] bg-[#0A0A0C]">
                <div className="flex items-center justify-between mb-4 text-[#E4E4E7]">
                  <span className="text-sm text-[#9C9CA5]">Subtotal</span>
                  <span className="font-heading text-xl text-[#C5A059]">
                    {formatPrice(cartTotal)}
                  </span>
                </div>
                <p className="text-[10px] text-[#9C9CA5] mb-6 tracking-wide">
                  Taxes and shipping calculated at checkout.
                </p>
                <Link to="/checkout" onClick={() => setIsCartOpen(false)}>
                  <button className="w-full py-4 bg-[#C5A059] text-[#050505] text-xs tracking-[0.2em] font-bold uppercase rounded-full hover:bg-[#D4B36A] transition-colors">
                    Proceed to Checkout
                  </button>
                </Link>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
