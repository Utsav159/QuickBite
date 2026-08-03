import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { updateQuantity, removeFromCart, applyCouponCode, removeCouponCode } from '../redux/cartSlice.js';
import { X, Trash2, Tag, ChevronRight, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';

export default function CartSidebar({ isOpen, onClose }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { cartItems, coupon, totals } = useSelector(state => state.cart);
  const { userInfo } = useSelector(state => state.auth);
  
  const [couponCode, setCouponCode] = useState('');
  const [couponError, setCouponError] = useState('');
  const [couponSuccess, setCouponSuccess] = useState('');

  const handleQtyChange = (foodId, qty) => {
    dispatch(updateQuantity({ foodId, qty }));
  };

  const handleRemove = (foodId) => {
    dispatch(removeFromCart(foodId));
  };

  const handleApplyCoupon = async (e) => {
    e.preventDefault();
    setCouponError('');
    setCouponSuccess('');

    if (!couponCode) return;
    if (!userInfo) return setCouponError('Please login to apply coupons');

    try {
      const config = {
        headers: { Authorization: `Bearer ${userInfo.token}` }
      };
      const { data } = await axios.post('/api/coupons/apply', {
        code: couponCode,
        amount: totals.subtotal
      }, config);

      dispatch(applyCouponCode(data));
      setCouponSuccess(`Coupon applied! ₹${Math.round(data.discountValue)} discount`);
      setCouponCode('');
    } catch (error) {
      setCouponError(error.response?.data?.message || 'Invalid coupon code');
    }
  };

  const handleCheckout = () => {
    onClose();
    if (!userInfo) {
      navigate('/login?redirect=checkout');
    } else {
      navigate('/checkout');
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black"
          />

          {/* Sidebar */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed bottom-0 right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-white shadow-2xl dark:bg-dark-900 border-l border-dark-100 dark:border-dark-800"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-dark-100 dark:border-dark-800 p-4">
              <div className="flex items-center gap-2">
                <ShoppingBag className="h-5 w-5 text-brand-500" />
                <span className="font-bold text-dark-900 dark:text-white">Your Cart</span>
                <span className="rounded-full bg-brand-50 px-2 py-0.5 text-xs font-bold text-brand-600 dark:bg-brand-950/20 dark:text-brand-500">
                  {cartItems.reduce((sum, item) => sum + item.qty, 0)}
                </span>
              </div>
              <button 
                onClick={onClose}
                className="rounded-full p-1 hover:bg-dark-100 dark:hover:bg-dark-800 text-dark-500 hover:text-dark-700"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            {/* Scrollable Items */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {cartItems.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <ShoppingBag className="h-16 w-16 text-dark-200 dark:text-dark-700 mb-4" />
                  <h3 className="font-bold text-dark-800 dark:text-dark-200 text-lg">Your cart is empty</h3>
                  <p className="text-sm text-dark-400 mt-1 max-w-[240px]">
                    Browse restaurants and add delicious meals to satisfy your hunger!
                  </p>
                  <button 
                    onClick={onClose}
                    className="mt-6 rounded-full bg-brand-500 text-white font-bold text-sm px-6 py-2.5 shadow hover:bg-brand-600 transition-colors"
                  >
                    Explore Food
                  </button>
                </div>
              ) : (
                cartItems.map((item) => (
                  <div key={item.foodId} className="flex gap-4 border-b border-dark-50 dark:border-dark-850 pb-4">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="h-20 w-20 rounded-2xl object-cover bg-dark-50 dark:bg-dark-800"
                    />
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start gap-2">
                          <h4 className="font-bold text-sm text-dark-900 dark:text-white line-clamp-1">
                            {item.name}
                          </h4>
                          <button 
                            onClick={() => handleRemove(item.foodId)}
                            className="text-dark-400 hover:text-red-500 transition-colors shrink-0"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                        <span className="text-xs text-dark-400">Unit Price: ₹{item.price}</span>
                      </div>
                      
                      <div className="flex justify-between items-center mt-2">
                        <span className="font-extrabold text-dark-900 dark:text-white text-sm">
                          ₹{item.price * item.qty}
                        </span>

                        <div className="flex items-center gap-2.5 rounded-full border border-dark-200 bg-dark-50 px-2 py-0.5 text-xs font-bold text-dark-700 dark:border-dark-800 dark:bg-dark-950 dark:text-dark-300">
                          <button onClick={() => handleQtyChange(item.foodId, item.qty - 1)} className="px-1.5">-</button>
                          <span>{item.qty}</span>
                          <button onClick={() => handleQtyChange(item.foodId, item.qty + 1)} className="px-1.5">+</button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Bottom Summary Section */}
            {cartItems.length > 0 && (
              <div className="border-t border-dark-100 bg-dark-50 p-4 dark:border-dark-800 dark:bg-dark-950/60 rounded-t-3xl">
                
                {/* Coupon Code */}
                {coupon ? (
                  <div className="flex items-center justify-between rounded-2xl bg-brand-50 border border-brand-100 px-4 py-2.5 text-xs text-brand-700 dark:bg-brand-950/20 dark:border-brand-900/40 dark:text-brand-500 mb-4">
                    <div className="flex items-center gap-2">
                      <Tag className="h-4 w-4 shrink-0" />
                      <span>Applied: <strong>{coupon.code}</strong> (₹{Math.round(totals.discount)} off)</span>
                    </div>
                    <button onClick={() => dispatch(removeCouponCode())} className="font-bold underline">
                      Remove
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleApplyCoupon} className="flex gap-2 mb-4">
                    <input 
                      type="text" 
                      placeholder="Enter promo coupon code"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      className="flex-1 rounded-full border border-dark-200 bg-white px-4 py-2 text-xs font-medium focus:border-brand-500 focus:outline-none dark:border-dark-800 dark:bg-dark-900 dark:text-white"
                    />
                    <button 
                      type="submit"
                      className="rounded-full bg-brand-500 px-5 py-2 text-xs font-bold text-white shadow hover:bg-brand-600 transition-colors"
                    >
                      Apply
                    </button>
                  </form>
                )}
                {couponError && <p className="text-[10px] text-red-500 font-bold mb-3">{couponError}</p>}
                {couponSuccess && <p className="text-[10px] text-emerald-500 font-bold mb-3">{couponSuccess}</p>}

                {/* Subtotals */}
                <div className="space-y-1.5 text-xs border-b border-dark-200/50 pb-3 mb-4 dark:border-dark-850">
                  <div className="flex justify-between text-dark-500 dark:text-dark-400">
                    <span>Subtotal</span>
                    <span>₹{totals.subtotal}</span>
                  </div>
                  {totals.discount > 0 && (
                    <div className="flex justify-between text-brand-500 font-medium">
                      <span>Discount</span>
                      <span>-₹{Math.round(totals.discount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-dark-500 dark:text-dark-400">
                    <span>GST (5%)</span>
                    <span>₹{totals.tax}</span>
                  </div>
                  <div className="flex justify-between text-dark-500 dark:text-dark-400">
                    <span>Delivery Charge</span>
                    <span>₹40</span>
                  </div>
                </div>

                {/* Grand Total */}
                <div className="flex justify-between items-baseline mb-5">
                  <span className="font-bold text-dark-900 dark:text-white text-base">Grand Total</span>
                  <span className="font-extrabold text-dark-950 dark:text-white text-2xl">
                    ₹{totals.grandTotal}
                  </span>
                </div>

                {/* Checkout Trigger */}
                <button
                  onClick={handleCheckout}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-brand-500 hover:bg-brand-600 py-3.5 text-sm font-bold text-white shadow-lg hover:shadow-brand-500/10 transition-all hover:scale-102"
                >
                  <span>Proceed to Checkout</span>
                  <ChevronRight className="h-4 w-4" />
                </button>

              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
