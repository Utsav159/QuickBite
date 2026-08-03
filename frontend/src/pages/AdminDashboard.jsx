import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchFoods, fetchCategories, fetchRestaurants } from '../redux/restaurantSlice.js';
import { updateOrderStatus } from '../redux/orderSlice.js';
import Loader from '../components/Loader.jsx';
import { BarChart3, ShoppingBag, Plus, Trash2, CheckCircle2, AlertCircle, Edit, DollarSign, Users, Award, Percent } from 'lucide-react';
import axios from 'axios';

export default function AdminDashboard() {
  const dispatch = useDispatch();
  const { userInfo } = useSelector((state) => state.auth);
  
  const [activeTab, setActiveTab] = useState('analytics'); // 'analytics', 'orders', 'foods', 'coupons'
  const [analytics, setAnalytics] = useState(null);
  const [loadingAnalytics, setLoadingAnalytics] = useState(true);
  
  const [orders, setOrders] = useState([]);
  const [loadingOrders, setLoadingOrders] = useState(true);

  // Foods state from Redux
  const { foods, categories, restaurants, loading: loadingFoods } = useSelector((state) => state.restaurants);

  // New Food form
  const [newFood, setNewFood] = useState({
    name: '', description: '', price: '', image: '', category: '', restaurant: '', isVegetarian: true
  });

  // Coupons
  const [coupons, setCoupons] = useState([]);
  const [newCoupon, setNewCoupon] = useState({
    code: '', discountType: 'flat', discountAmount: '', minPurchase: '', expiryDate: ''
  });

  const [notif, setNotif] = useState({ error: '', success: '' });

  const loadAnalytics = async () => {
    try {
      setLoadingAnalytics(true);
      const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
      const { data } = await axios.get('/api/admin/analytics', config);
      setAnalytics(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingAnalytics(false);
    }
  };

  const loadOrders = async () => {
    try {
      setLoadingOrders(true);
      const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
      const { data } = await axios.get('/api/orders', config);
      setOrders(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingOrders(false);
    }
  };

  const loadCoupons = async () => {
    try {
      const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
      const { data } = await axios.get('/api/coupons', config);
      setCoupons(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadAnalytics();
    loadOrders();
    loadCoupons();
    dispatch(fetchFoods());
    dispatch(fetchCategories());
    dispatch(fetchRestaurants());
  }, [dispatch]);

  const handleStatusChange = async (orderId, status) => {
    setNotif({ error: '', success: '' });
    try {
      await dispatch(updateOrderStatus({ orderId, status })).unwrap();
      setNotif({ error: '', success: `Order status updated to ${status}!` });
      loadOrders();
      loadAnalytics();
    } catch (err) {
      setNotif({ error: err || 'Failed to update order status', success: '' });
    }
  };

  const handleFoodCreate = async (e) => {
    e.preventDefault();
    setNotif({ error: '', success: '' });
    if (!newFood.name || !newFood.price || !newFood.category || !newFood.restaurant) {
      return setNotif({ error: 'Please enter all required food details', success: '' });
    }
    try {
      const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
      await axios.post('/api/foods', newFood, config);
      setNotif({ error: '', success: 'Food item added successfully!' });
      setNewFood({ name: '', description: '', price: '', image: '', category: '', restaurant: '', isVegetarian: true });
      dispatch(fetchFoods());
    } catch (err) {
      setNotif({ error: err.response?.data?.message || 'Failed to add food', success: '' });
    }
  };

  const handleFoodDelete = async (id) => {
    setNotif({ error: '', success: '' });
    try {
      const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
      await axios.delete(`/api/foods/${id}`, config);
      setNotif({ error: '', success: 'Food item deleted successfully!' });
      dispatch(fetchFoods());
    } catch (err) {
      setNotif({ error: err.response?.data?.message || 'Failed to delete food', success: '' });
    }
  };

  const handleCouponCreate = async (e) => {
    e.preventDefault();
    setNotif({ error: '', success: '' });
    if (!newCoupon.code || !newCoupon.discountAmount || !newCoupon.expiryDate) {
      return setNotif({ error: 'Please enter all coupon details', success: '' });
    }
    try {
      const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
      await axios.post('/api/coupons', newCoupon, config);
      setNotif({ error: '', success: 'Coupon created successfully!' });
      setNewCoupon({ code: '', discountType: 'flat', discountAmount: '', minPurchase: '', expiryDate: '' });
      loadCoupons();
    } catch (err) {
      setNotif({ error: err.response?.data?.message || 'Failed to create coupon', success: '' });
    }
  };

  const handleCouponDelete = async (id) => {
    setNotif({ error: '', success: '' });
    try {
      const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
      await axios.delete(`/api/coupons/${id}`, config);
      setNotif({ error: '', success: 'Coupon deleted successfully!' });
      loadCoupons();
    } catch (err) {
      setNotif({ error: err.response?.data?.message || 'Failed to delete coupon', success: '' });
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-dark-200 dark:border-dark-800 pb-6 mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-dark-900 dark:text-white">Admin Dashboard</h1>
          <p className="text-sm text-dark-500 mt-1">Manage users, menus, coupon promotions and active deliveries</p>
        </div>
        
        {/* Navigation Tabs */}
        <div className="flex gap-2 bg-dark-100 dark:bg-dark-900 p-1.5 rounded-full self-start md:self-auto">
          {[
            { id: 'analytics', label: 'Analytics' },
            { id: 'orders', label: 'Orders' },
            { id: 'foods', label: 'Menu' },
            { id: 'coupons', label: 'Coupons' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-full px-4 py-1.5 text-xs font-bold transition-all ${
                activeTab === tab.id 
                  ? 'bg-white text-brand-500 shadow dark:bg-dark-800' 
                  : 'text-dark-500 hover:text-dark-900 dark:text-dark-400 dark:hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {notif.error && (
        <div className="rounded-2xl bg-red-50 border border-red-100 p-4 text-sm text-red-600 font-semibold mb-6 flex items-center gap-2 dark:bg-red-950/10 dark:border-red-900/30 dark:text-red-500">
          <AlertCircle className="h-5 w-5 shrink-0" />
          <span>{notif.error}</span>
        </div>
      )}
      {notif.success && (
        <div className="rounded-2xl bg-emerald-50 border border-emerald-100 p-4 text-sm text-emerald-600 font-semibold mb-6 flex items-center gap-2 dark:bg-emerald-950/10 dark:border-emerald-900/30 dark:text-emerald-500">
          <CheckCircle2 className="h-5 w-5 shrink-0" />
          <span>{notif.success}</span>
        </div>
      )}

      {/* Tabs Content */}
      {activeTab === 'analytics' && (
        <div className="space-y-8">
          {loadingAnalytics ? <Loader /> : analytics && (
            <>
              {/* Stat Cards */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="rounded-3xl bg-white border border-dark-100 p-6 dark:bg-dark-900 dark:border-dark-800 shadow-sm flex items-center gap-4">
                  <div className="rounded-full bg-brand-100 p-3 text-brand-600 dark:bg-brand-950/40 dark:text-brand-500">
                    <DollarSign className="h-6 w-6" />
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase font-bold text-dark-400">Total Revenue</span>
                    <span className="text-xl font-black text-dark-900 dark:text-white">₹{analytics.summary.revenue}</span>
                  </div>
                </div>

                <div className="rounded-3xl bg-white border border-dark-100 p-6 dark:bg-dark-900 dark:border-dark-800 shadow-sm flex items-center gap-4">
                  <div className="rounded-full bg-blue-100 p-3 text-blue-600 dark:bg-blue-950/40 dark:text-blue-500">
                    <ShoppingBag className="h-6 w-6" />
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase font-bold text-dark-400">Total Orders</span>
                    <span className="text-xl font-black text-dark-900 dark:text-white">{analytics.summary.orders}</span>
                  </div>
                </div>

                <div className="rounded-3xl bg-white border border-dark-100 p-6 dark:bg-dark-900 dark:border-dark-800 shadow-sm flex items-center gap-4">
                  <div className="rounded-full bg-emerald-100 p-3 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-500">
                    <Award className="h-6 w-6" />
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase font-bold text-dark-400">Restaurants</span>
                    <span className="text-xl font-black text-dark-900 dark:text-white">{analytics.summary.restaurants}</span>
                  </div>
                </div>

                <div className="rounded-3xl bg-white border border-dark-100 p-6 dark:bg-dark-900 dark:border-dark-800 shadow-sm flex items-center gap-4">
                  <div className="rounded-full bg-purple-100 p-3 text-purple-600 dark:bg-purple-950/40 dark:text-purple-500">
                    <Users className="h-6 w-6" />
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase font-bold text-dark-400">Total Customers</span>
                    <span className="text-xl font-black text-dark-900 dark:text-white">{analytics.summary.users}</span>
                  </div>
                </div>
              </div>

              {/* Aggregates Trend lists */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="rounded-3xl bg-white border border-dark-100 p-6 dark:bg-dark-900 dark:border-dark-800 shadow-sm">
                  <h3 className="font-bold text-sm text-dark-900 dark:text-white mb-4">Daily Sales Log</h3>
                  <div className="space-y-3">
                    {analytics.salesTrend.map(trend => (
                      <div key={trend._id} className="flex justify-between items-center text-xs">
                        <span className="font-bold text-dark-700 dark:text-dark-300">{trend._id}</span>
                        <div className="flex gap-4">
                          <span className="text-dark-400">{trend.count} orders</span>
                          <span className="font-extrabold text-dark-900 dark:text-white">₹{trend.totalSales}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-3xl bg-white border border-dark-100 p-6 dark:bg-dark-900 dark:border-dark-800 shadow-sm">
                  <h3 className="font-bold text-sm text-dark-900 dark:text-white mb-4">OrderStatus Breakdown</h3>
                  <div className="space-y-3">
                    {analytics.statusBreakdown.map(bd => (
                      <div key={bd._id} className="flex justify-between items-center text-xs">
                        <span className="font-bold text-dark-700 dark:text-dark-300 uppercase tracking-wider">{bd._id}</span>
                        <span className="rounded-full bg-dark-100 px-3 py-1 font-bold text-dark-800 dark:bg-dark-800 dark:text-dark-300">{bd.count} orders</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      )}

      {activeTab === 'orders' && (
        <div className="rounded-3xl bg-white border border-dark-100 overflow-hidden dark:bg-dark-900 dark:border-dark-800 shadow-sm">
          {loadingOrders ? <Loader /> : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-dark-50 text-dark-400 uppercase font-bold dark:bg-dark-950">
                  <tr>
                    <th className="px-6 py-4">Order ID</th>
                    <th className="px-6 py-4">Customer</th>
                    <th className="px-6 py-4">Restaurant</th>
                    <th className="px-6 py-4">Total Bill</th>
                    <th className="px-6 py-4">Payment</th>
                    <th className="px-6 py-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-dark-100 dark:divide-dark-850">
                  {orders.map((order) => (
                    <tr key={order._id} className="hover:bg-dark-50/50 dark:hover:bg-dark-850/20">
                      <td className="px-6 py-4 font-bold text-brand-500">#{order._id.substr(-6).toUpperCase()}</td>
                      <td className="px-6 py-4">{order.user?.name || 'Guest'}</td>
                      <td className="px-6 py-4 font-semibold">{order.restaurant?.name || 'Restaurant'}</td>
                      <td className="px-6 py-4 font-bold">₹{order.grandTotal}</td>
                      <td className="px-6 py-4 uppercase">
                        <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${order.paymentStatus === 'paid' ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'}`}>
                          {order.paymentStatus}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <select 
                          value={order.status}
                          onChange={(e) => handleStatusChange(order._id, e.target.value)}
                          className="rounded-full border border-dark-200 bg-white py-1 px-3 focus:outline-none dark:border-dark-800 dark:bg-dark-900 text-[10px] font-bold uppercase tracking-wider"
                        >
                          <option value="placed">Placed</option>
                          <option value="preparing">Preparing</option>
                          <option value="out_for_delivery">Out for Delivery</option>
                          <option value="delivered">Delivered</option>
                          <option value="cancelled">Cancelled</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {activeTab === 'foods' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Add Food Form */}
          <div className="lg:col-span-4 rounded-3xl bg-white border border-dark-100 p-6 dark:bg-dark-900 dark:border-dark-800 shadow-sm">
            <h3 className="font-bold text-sm text-dark-900 dark:text-white border-b border-dark-100 dark:border-dark-800 pb-4 mb-4">
              Add Menu Item
            </h3>

            <form onSubmit={handleFoodCreate} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-dark-500 mb-1">Food Name *</label>
                <input 
                  type="text" 
                  required
                  value={newFood.name}
                  onChange={(e) => setNewFood({ ...newFood, name: e.target.value })}
                  className="w-full text-xs rounded-full border border-dark-200 bg-white py-2.5 px-4 focus:outline-none dark:border-dark-800 dark:bg-dark-950 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-dark-500 mb-1">Description</label>
                <textarea 
                  value={newFood.description}
                  onChange={(e) => setNewFood({ ...newFood, description: e.target.value })}
                  className="w-full text-xs rounded-2xl border border-dark-200 bg-white py-2.5 px-4 focus:outline-none dark:border-dark-800 dark:bg-dark-950 dark:text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-dark-500 mb-1">Price (₹) *</label>
                  <input 
                    type="number" 
                    required
                    value={newFood.price}
                    onChange={(e) => setNewFood({ ...newFood, price: e.target.value })}
                    className="w-full text-xs rounded-full border border-dark-200 bg-white py-2.5 px-4 focus:outline-none dark:border-dark-800 dark:bg-dark-950 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-dark-500 mb-1">Is Vegetarian</label>
                  <select 
                    value={newFood.isVegetarian}
                    onChange={(e) => setNewFood({ ...newFood, isVegetarian: e.target.value === 'true' })}
                    className="w-full text-xs rounded-full border border-dark-200 bg-white py-2.5 px-4 focus:outline-none dark:border-dark-800 dark:bg-dark-950 dark:text-white"
                  >
                    <option value="true">Yes (Veg)</option>
                    <option value="false">No (Non-Veg)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-dark-500 mb-1">Image URL</label>
                <input 
                  type="text" 
                  value={newFood.image}
                  onChange={(e) => setNewFood({ ...newFood, image: e.target.value })}
                  placeholder="https://images.unsplash.com/photo..."
                  className="w-full text-xs rounded-full border border-dark-200 bg-white py-2.5 px-4 focus:outline-none dark:border-dark-800 dark:bg-dark-950 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-dark-500 mb-1">Restaurant *</label>
                <select 
                  required
                  value={newFood.restaurant}
                  onChange={(e) => setNewFood({ ...newFood, restaurant: e.target.value })}
                  className="w-full text-xs rounded-full border border-dark-200 bg-white py-2.5 px-4 focus:outline-none dark:border-dark-800 dark:bg-dark-950 dark:text-white"
                >
                  <option value="">Select Restaurant</option>
                  {restaurants.map(r => (
                    <option key={r._id} value={r._id}>{r.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-dark-500 mb-1">Category *</label>
                <select 
                  required
                  value={newFood.category}
                  onChange={(e) => setNewFood({ ...newFood, category: e.target.value })}
                  className="w-full text-xs rounded-full border border-dark-200 bg-white py-2.5 px-4 focus:outline-none dark:border-dark-800 dark:bg-dark-950 dark:text-white"
                >
                  <option value="">Select Category</option>
                  {categories.map(c => (
                    <option key={c._id} value={c._id}>{c.name}</option>
                  ))}
                </select>
              </div>

              <button type="submit" className="w-full rounded-full bg-brand-500 py-3 text-xs font-bold text-white shadow hover:bg-brand-600 transition-colors">
                Add Food Item
              </button>
            </form>
          </div>

          {/* Foods list table */}
          <div className="lg:col-span-8 rounded-3xl bg-white border border-dark-100 overflow-hidden dark:bg-dark-900 dark:border-dark-800 shadow-sm">
            {loadingFoods ? <Loader /> : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-dark-50 text-dark-400 uppercase font-bold dark:bg-dark-950">
                    <tr>
                      <th className="px-6 py-4">Food</th>
                      <th className="px-6 py-4">Restaurant</th>
                      <th className="px-6 py-4">Category</th>
                      <th className="px-6 py-4">Price</th>
                      <th className="px-6 py-4">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-dark-100 dark:divide-dark-850">
                    {foods.map((food) => (
                      <tr key={food._id} className="hover:bg-dark-50/50 dark:hover:bg-dark-850/20">
                        <td className="px-6 py-4 flex items-center gap-3">
                          <img src={food.image} alt={food.name} className="h-10 w-10 rounded-xl object-cover shrink-0" />
                          <div>
                            <span className="font-bold text-dark-900 dark:text-white block">{food.name}</span>
                            <span className={`text-[9px] font-bold uppercase ${food.isVegetarian ? 'text-emerald-500' : 'text-red-500'}`}>
                              {food.isVegetarian ? 'Veg' : 'Non-Veg'}
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-4">{food.restaurant?.name || 'Restaurant'}</td>
                        <td className="px-6 py-4">{food.category?.name || 'Category'}</td>
                        <td className="px-6 py-4 font-bold">₹{food.price}</td>
                        <td className="px-6 py-4">
                          <button 
                            onClick={() => handleFoodDelete(food._id)}
                            className="rounded-full p-2 hover:bg-red-50 text-red-500 dark:hover:bg-red-950/20 transition-colors"
                            title="Delete Item"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

        </div>
      )}

      {activeTab === 'coupons' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Add Coupon Form */}
          <div className="lg:col-span-4 rounded-3xl bg-white border border-dark-100 p-6 dark:bg-dark-900 dark:border-dark-800 shadow-sm">
            <h3 className="font-bold text-sm text-dark-900 dark:text-white border-b border-dark-100 dark:border-dark-800 pb-4 mb-4">
              Add Promo Coupon
            </h3>

            <form onSubmit={handleCouponCreate} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-dark-500 mb-1">Coupon Code *</label>
                <input 
                  type="text" 
                  required
                  placeholder="SUPER30"
                  value={newCoupon.code}
                  onChange={(e) => setNewCoupon({ ...newCoupon, code: e.target.value })}
                  className="w-full text-xs rounded-full border border-dark-200 bg-white py-2.5 px-4 focus:outline-none dark:border-dark-800 dark:bg-dark-950 dark:text-white uppercase"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-dark-500 mb-1">Discount Type</label>
                  <select 
                    value={newCoupon.discountType}
                    onChange={(e) => setNewCoupon({ ...newCoupon, discountType: e.target.value })}
                    className="w-full text-xs rounded-full border border-dark-200 bg-white py-2.5 px-4 focus:outline-none dark:border-dark-800 dark:bg-dark-950 dark:text-white"
                  >
                    <option value="flat">Flat Value (₹)</option>
                    <option value="percentage">Percentage (%)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-dark-500 mb-1">Discount Amount *</label>
                  <input 
                    type="number" 
                    required
                    value={newCoupon.discountAmount}
                    onChange={(e) => setNewCoupon({ ...newCoupon, discountAmount: e.target.value })}
                    className="w-full text-xs rounded-full border border-dark-200 bg-white py-2.5 px-4 focus:outline-none dark:border-dark-800 dark:bg-dark-950 dark:text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-dark-500 mb-1">Min Order purchase (₹)</label>
                  <input 
                    type="number" 
                    value={newCoupon.minPurchase}
                    onChange={(e) => setNewCoupon({ ...newCoupon, minPurchase: e.target.value })}
                    className="w-full text-xs rounded-full border border-dark-200 bg-white py-2.5 px-4 focus:outline-none dark:border-dark-800 dark:bg-dark-950 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-dark-500 mb-1">Expiry Date *</label>
                  <input 
                    type="date" 
                    required
                    value={newCoupon.expiryDate}
                    onChange={(e) => setNewCoupon({ ...newCoupon, expiryDate: e.target.value })}
                    className="w-full text-xs rounded-full border border-dark-200 bg-white py-2.5 px-4 focus:outline-none dark:border-dark-800 dark:bg-dark-950 dark:text-white"
                  />
                </div>
              </div>

              <button type="submit" className="w-full rounded-full bg-brand-500 py-3 text-xs font-bold text-white shadow hover:bg-brand-600 transition-colors">
                Create Coupon
              </button>
            </form>
          </div>

          {/* Coupons list table */}
          <div className="lg:col-span-8 rounded-3xl bg-white border border-dark-100 overflow-hidden dark:bg-dark-900 dark:border-dark-800 shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-dark-50 text-dark-400 uppercase font-bold dark:bg-dark-950">
                  <tr>
                    <th className="px-6 py-4">Code</th>
                    <th className="px-6 py-4">Discount</th>
                    <th className="px-6 py-4">Min Spend</th>
                    <th className="px-6 py-4">Expires</th>
                    <th className="px-6 py-4">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-dark-100 dark:divide-dark-850">
                  {coupons.map((coupon) => (
                    <tr key={coupon._id} className="hover:bg-dark-50/50 dark:hover:bg-dark-850/20">
                      <td className="px-6 py-4 font-bold flex items-center gap-1.5 text-brand-600 uppercase">
                        <Percent className="h-4 w-4" />
                        {coupon.code}
                      </td>
                      <td className="px-6 py-4">
                        {coupon.discountType === 'percentage' ? `${coupon.discountAmount}% Off` : `₹${coupon.discountAmount} Flat`}
                      </td>
                      <td className="px-6 py-4">₹{coupon.minPurchase || 0}</td>
                      <td className="px-6 py-4">
                        {new Date(coupon.expiryDate).toLocaleDateString(undefined, { dateStyle: 'medium' })}
                      </td>
                      <td className="px-6 py-4">
                        <button 
                          onClick={() => handleCouponDelete(coupon._id)}
                          className="rounded-full p-2 hover:bg-red-50 text-red-500 dark:hover:bg-red-950/20 transition-colors"
                          title="Delete Coupon"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      )}

    </div>
  );
}
