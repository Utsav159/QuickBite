import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { placeOrder } from '../redux/orderSlice.js';
import { fetchUserProfile, addAddress } from '../redux/authSlice.js';
import { CreditCard, Truck, AlertCircle, CheckCircle, MapPin, Plus, Check } from 'lucide-react';
import axios from 'axios';

export default function Checkout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { cartItems, totals, cartRestaurant } = useSelector((state) => state.cart);
  const { userInfo, addresses } = useSelector((state) => state.auth);

  const [selectedAddress, setSelectedAddress] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('cod'); // 'cod' or 'card'
  const [placing, setPlacing] = useState(false);
  const [error, setError] = useState('');

  // Address form modal/inputs
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [newAddress, setNewAddress] = useState({
    title: 'Home',
    street: '',
    city: '',
    state: '',
    postalCode: ''
  });

  useEffect(() => {
    if (cartItems.length === 0) {
      navigate('/');
      return;
    }
    dispatch(fetchUserProfile());
  }, [dispatch, navigate, cartItems]);

  useEffect(() => {
    if (addresses.length > 0) {
      const defaultAddr = addresses.find(addr => addr.isDefault) || addresses[0];
      setSelectedAddress(defaultAddr);
    }
  }, [addresses]);

  const handleAddressSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const { title, street, city, state, postalCode } = newAddress;
    if (!street || !city || !state || !postalCode) {
      return setError('Please fill all address fields');
    }
    try {
      await dispatch(addAddress(newAddress)).unwrap();
      setShowAddressForm(false);
      setNewAddress({ title: 'Home', street: '', city: '', state: '', postalCode: '' });
    } catch (err) {
      setError(err || 'Failed to save address');
    }
  };

  const handlePlaceOrder = async () => {
    if (!selectedAddress) {
      return setError('Please select a delivery address');
    }

    setPlacing(true);
    setError('');

    const orderData = {
      restaurant: cartRestaurant,
      items: cartItems.map(item => ({
        food: item.foodId,
        name: item.name,
        price: item.price,
        qty: item.qty
      })),
      deliveryAddress: selectedAddress,
      totalAmount: totals.subtotal,
      grandTotal: totals.grandTotal,
      paymentMethod
    };

    try {
      if (paymentMethod === 'card') {
        // Process Stripe Payment simulation
        const config = {
          headers: { Authorization: `Bearer ${userInfo.token}` }
        };
        const paymentRes = await axios.post('/api/payments/process', {
          amount: totals.grandTotal
        }, config);

        if (!paymentRes.data.success) {
          throw new Error('Payment processing failed');
        }
      }

      // Create Order
      const response = await dispatch(placeOrder(orderData)).unwrap();
      navigate(`/order/track/${response._id}`);
    } catch (err) {
      setError(err.message || 'Failed to place order');
    } finally {
      setPlacing(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-extrabold text-dark-900 dark:text-white mb-8">Checkout</h1>

      {error && (
        <div className="rounded-2xl bg-red-50 border border-red-100 p-4 text-sm text-red-600 font-semibold mb-6 flex items-center gap-2 dark:bg-red-950/10 dark:border-red-900/30 dark:text-red-500">
          <AlertCircle className="h-5 w-5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left column: Address and Payment */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* Address Card */}
          <div className="rounded-3xl bg-white border border-dark-100 p-6 dark:bg-dark-900 dark:border-dark-800 shadow-sm">
            <div className="flex items-center justify-between border-b border-dark-100 dark:border-dark-800 pb-4 mb-4">
              <h2 className="text-lg font-bold text-dark-900 dark:text-white flex items-center gap-2">
                <MapPin className="h-5 w-5 text-brand-500" />
                Delivery Address
              </h2>
              <button 
                onClick={() => setShowAddressForm(!showAddressForm)}
                className="flex items-center gap-1 text-xs font-bold text-brand-500 hover:underline"
              >
                <Plus className="h-3.5 w-3.5" />
                Add New Address
              </button>
            </div>

            {showAddressForm && (
              <form onSubmit={handleAddressSubmit} className="mb-6 p-4 bg-dark-50 dark:bg-dark-950/40 rounded-2xl border border-dark-200 dark:border-dark-800 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-dark-500 mb-1">Title (e.g. Home, Work)</label>
                    <input 
                      type="text" 
                      value={newAddress.title}
                      onChange={(e) => setNewAddress({ ...newAddress, title: e.target.value })}
                      className="w-full text-xs rounded-full border border-dark-200 bg-white py-2 px-4 focus:border-brand-500 focus:outline-none dark:border-dark-800 dark:bg-dark-900 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-dark-500 mb-1">Postal Code</label>
                    <input 
                      type="text" 
                      required
                      value={newAddress.postalCode}
                      onChange={(e) => setNewAddress({ ...newAddress, postalCode: e.target.value })}
                      className="w-full text-xs rounded-full border border-dark-200 bg-white py-2 px-4 focus:border-brand-500 focus:outline-none dark:border-dark-800 dark:bg-dark-900 dark:text-white"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-dark-500 mb-1">Street Address</label>
                  <input 
                    type="text" 
                    required
                    value={newAddress.street}
                    onChange={(e) => setNewAddress({ ...newAddress, street: e.target.value })}
                    className="w-full text-xs rounded-full border border-dark-200 bg-white py-2 px-4 focus:border-brand-500 focus:outline-none dark:border-dark-800 dark:bg-dark-900 dark:text-white"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-dark-500 mb-1">City</label>
                    <input 
                      type="text" 
                      required
                      value={newAddress.city}
                      onChange={(e) => setNewAddress({ ...newAddress, city: e.target.value })}
                      className="w-full text-xs rounded-full border border-dark-200 bg-white py-2 px-4 focus:border-brand-500 focus:outline-none dark:border-dark-800 dark:bg-dark-900 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-dark-500 mb-1">State</label>
                    <input 
                      type="text" 
                      required
                      value={newAddress.state}
                      onChange={(e) => setNewAddress({ ...newAddress, state: e.target.value })}
                      className="w-full text-xs rounded-full border border-dark-200 bg-white py-2 px-4 focus:border-brand-500 focus:outline-none dark:border-dark-800 dark:bg-dark-900 dark:text-white"
                    />
                  </div>
                </div>
                <div className="flex gap-2">
                  <button type="submit" className="rounded-full bg-brand-500 px-5 py-2 text-xs font-bold text-white shadow">Save Address</button>
                  <button type="button" onClick={() => setShowAddressForm(false)} className="rounded-full border border-dark-200 dark:border-dark-800 px-5 py-2 text-xs font-bold text-dark-700 dark:text-dark-300">Cancel</button>
                </div>
              </form>
            )}

            {/* List addresses */}
            {addresses.length === 0 ? (
              <p className="text-sm text-dark-400">No addresses saved. Please add a delivery address to complete your order.</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {addresses.map((addr) => {
                  const isSel = selectedAddress?._id === addr._id;
                  return (
                    <div 
                      key={addr._id}
                      onClick={() => setSelectedAddress(addr)}
                      className={`relative cursor-pointer p-4 rounded-2xl border transition-all ${
                        isSel 
                          ? 'border-brand-500 bg-brand-50/30 dark:bg-brand-950/10' 
                          : 'border-dark-200 dark:border-dark-800 hover:bg-dark-50 dark:hover:bg-dark-850'
                      }`}
                    >
                      {isSel && (
                        <div className="absolute top-3 right-3 rounded-full bg-brand-500 p-0.5 text-white">
                          <Check className="h-3 w-3" />
                        </div>
                      )}
                      <p className="font-bold text-xs text-brand-600 uppercase tracking-wider mb-1">{addr.title}</p>
                      <p className="text-xs text-dark-700 dark:text-dark-300 line-clamp-1">{addr.street}</p>
                      <p className="text-xs text-dark-400 mt-0.5">{addr.city}, {addr.state} - {addr.postalCode}</p>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Payment Card */}
          <div className="rounded-3xl bg-white border border-dark-100 p-6 dark:bg-dark-900 dark:border-dark-800 shadow-sm">
            <h2 className="text-lg font-bold text-dark-900 dark:text-white flex items-center gap-2 border-b border-dark-100 dark:border-dark-800 pb-4 mb-4">
              <CreditCard className="h-5 w-5 text-brand-500" />
              Payment Method
            </h2>

            <div className="grid grid-cols-2 gap-4">
              <div 
                onClick={() => setPaymentMethod('cod')}
                className={`flex items-center gap-3 cursor-pointer p-4 rounded-2xl border transition-all ${
                  paymentMethod === 'cod' 
                    ? 'border-brand-500 bg-brand-50/30 dark:bg-brand-950/10' 
                    : 'border-dark-200 dark:border-dark-800 hover:bg-dark-50 dark:hover:bg-dark-850'
                }`}
              >
                <div className={`h-4 w-4 rounded-full border flex items-center justify-center ${paymentMethod === 'cod' ? 'border-brand-500 text-brand-500' : 'border-dark-400'}`}>
                  {paymentMethod === 'cod' && <span className="h-2.5 w-2.5 rounded-full bg-brand-500" />}
                </div>
                <div>
                  <p className="text-xs font-bold text-dark-800 dark:text-dark-200">Cash on Delivery</p>
                  <p className="text-[10px] text-dark-400 mt-0.5">Pay in cash when order arrives</p>
                </div>
              </div>

              <div 
                onClick={() => setPaymentMethod('card')}
                className={`flex items-center gap-3 cursor-pointer p-4 rounded-2xl border transition-all ${
                  paymentMethod === 'card' 
                    ? 'border-brand-500 bg-brand-50/30 dark:bg-brand-950/10' 
                    : 'border-dark-200 dark:border-dark-800 hover:bg-dark-50 dark:hover:bg-dark-850'
                }`}
              >
                <div className={`h-4 w-4 rounded-full border flex items-center justify-center ${paymentMethod === 'card' ? 'border-brand-500 text-brand-500' : 'border-dark-400'}`}>
                  {paymentMethod === 'card' && <span className="h-2.5 w-2.5 rounded-full bg-brand-500" />}
                </div>
                <div>
                  <p className="text-xs font-bold text-dark-800 dark:text-dark-200">Online Payment</p>
                  <p className="text-[10px] text-dark-400 mt-0.5">Credit/Debit Card (Simulated)</p>
                </div>
              </div>
            </div>

            {paymentMethod === 'card' && (
              <div className="mt-6 p-4 rounded-2xl bg-dark-50 border border-dark-200 dark:bg-dark-950/20 dark:border-dark-850 space-y-4">
                <p className="text-[10px] font-bold uppercase tracking-wider text-dark-400">Card details (Simulated Sandbox)</p>
                <div className="space-y-3">
                  <input 
                    type="text" 
                    placeholder="Card Number: 4242 4242 4242 4242"
                    disabled
                    className="w-full text-xs rounded-full border border-dark-200 bg-white py-2.5 px-4 focus:outline-none dark:border-dark-800 dark:bg-dark-900 text-dark-500"
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <input 
                      type="text" 
                      placeholder="MM/YY: 12/28"
                      disabled
                      className="w-full text-xs rounded-full border border-dark-200 bg-white py-2.5 px-4 focus:outline-none dark:border-dark-800 dark:bg-dark-900 text-dark-500"
                    />
                    <input 
                      type="text" 
                      placeholder="CVC: 123"
                      disabled
                      className="w-full text-xs rounded-full border border-dark-200 bg-white py-2.5 px-4 focus:outline-none dark:border-dark-800 dark:bg-dark-900 text-dark-500"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

        </div>

        {/* Right column: Order Summary */}
        <div className="lg:col-span-4 rounded-3xl bg-white border border-dark-100 p-6 dark:bg-dark-900 dark:border-dark-800 shadow-sm">
          <h2 className="text-lg font-bold text-dark-900 dark:text-white border-b border-dark-100 dark:border-dark-800 pb-4 mb-4">
            Order Summary
          </h2>

          <div className="space-y-4 max-h-60 overflow-y-auto mb-4 scrollbar-none pr-1">
            {cartItems.map((item) => (
              <div key={item.foodId} className="flex justify-between items-center text-xs">
                <div>
                  <p className="font-bold text-dark-805 dark:text-white">{item.name}</p>
                  <p className="text-dark-400 mt-0.5">₹{item.price} x {item.qty}</p>
                </div>
                <span className="font-bold text-dark-800 dark:text-white">₹{item.price * item.qty}</span>
              </div>
            ))}
          </div>

          <div className="border-t border-dark-100 dark:border-dark-800 pt-4 space-y-2 text-xs text-dark-500 dark:text-dark-400">
            <div className="flex justify-between">
              <span>Items Total</span>
              <span>₹{totals.subtotal}</span>
            </div>
            {totals.discount > 0 && (
              <div className="flex justify-between text-brand-500">
                <span>Discount</span>
                <span>-₹{Math.round(totals.discount)}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span>GST (5%)</span>
              <span>₹{totals.tax}</span>
            </div>
            <div className="flex justify-between">
              <span>Delivery Fee</span>
              <span>₹40</span>
            </div>
            <div className="flex justify-between font-extrabold text-sm text-dark-950 dark:text-white border-t border-dark-100 dark:border-dark-800 pt-4">
              <span>Grand Total</span>
              <span>₹{totals.grandTotal}</span>
            </div>
          </div>

          <button
            onClick={handlePlaceOrder}
            disabled={placing}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-brand-500 hover:bg-brand-600 py-3.5 text-sm font-bold text-white shadow-lg disabled:opacity-50 mt-6 transition-all hover:scale-101"
          >
            {placing ? 'Placing Order...' : 'Place Order'}
          </button>
        </div>

      </div>
    </div>
  );
}
