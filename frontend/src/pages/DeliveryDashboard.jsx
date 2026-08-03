import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchDeliveryOrders, updateDeliveryJob } from '../redux/orderSlice.js';
import Loader from '../components/Loader.jsx';
import { MapPin, Phone, CheckCircle, Navigation, Shield, Award, AlertCircle, ShoppingBag } from 'lucide-react';

export default function DeliveryDashboard() {
  const dispatch = useDispatch();
  const { userInfo } = useSelector((state) => state.auth);
  const { deliveryOrders, loading } = useSelector((state) => state.orders);
  
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    dispatch(fetchDeliveryOrders());
  }, [dispatch]);

  const handleAction = async (orderId, action) => {
    setSuccessMsg('');
    try {
      await dispatch(updateDeliveryJob({ orderId, action })).unwrap();
      setSuccessMsg(`Order updated successfully!`);
      dispatch(fetchDeliveryOrders());
    } catch (err) {
      alert(err || 'Failed to update order status');
    }
  };

  const activeJobs = deliveryOrders.filter(o => o.status !== 'delivered' && o.status !== 'cancelled');
  const pastJobs = deliveryOrders.filter(o => o.status === 'delivered');

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      
      {/* Header */}
      <div className="border-b border-dark-200 dark:border-dark-800 pb-6 mb-8">
        <span className="text-xs font-extrabold text-emerald-500 uppercase tracking-widest">Rider Console</span>
        <h1 className="text-3xl font-extrabold text-dark-900 dark:text-white mt-1">Delivery Dashboard</h1>
        <p className="text-sm text-dark-400 mt-0.5">Welcome back, {userInfo?.name}. Check your active tasks.</p>
      </div>

      {successMsg && (
        <div className="rounded-2xl bg-emerald-50 border border-emerald-100 p-4 text-sm text-emerald-600 font-semibold mb-6 dark:bg-emerald-950/10 dark:border-emerald-900/30 dark:text-emerald-500">
          {successMsg}
        </div>
      )}

      {loading ? (
        <Loader />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: Active tasks */}
          <div className="lg:col-span-8 space-y-6">
            <h2 className="text-lg font-bold text-dark-900 dark:text-white flex items-center gap-2">
              <Navigation className="h-5 w-5 text-emerald-500 animate-pulse" />
              Active Orders
            </h2>

            {activeJobs.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-3xl dark:bg-dark-900 border border-dark-100 dark:border-dark-800">
                <p className="text-dark-500 font-bold">No active delivery jobs assigned or available.</p>
              </div>
            ) : (
              <div className="space-y-6">
                {activeJobs.map((order) => {
                  const isAssignedToMe = order.deliveryPartner === userInfo._id;

                  return (
                    <div 
                      key={order._id}
                      className={`rounded-3xl border p-6 bg-white dark:bg-dark-900 shadow-sm transition-all ${
                        isAssignedToMe ? 'border-emerald-500/40' : 'border-dark-100 dark:border-dark-800'
                      }`}
                    >
                      <div className="flex justify-between items-start gap-4 flex-wrap border-b border-dark-100 dark:border-dark-850 pb-4 mb-4">
                        <div>
                          <span className="text-[10px] font-extrabold uppercase tracking-widest text-emerald-600 bg-emerald-50 dark:bg-emerald-950/20 dark:text-emerald-500 px-2.5 py-0.5 rounded-full">
                            {order.status}
                          </span>
                          <h3 className="font-extrabold text-sm text-dark-900 dark:text-white mt-2">
                            Order #{order._id.substr(-6).toUpperCase()}
                          </h3>
                        </div>
                        <div className="text-right">
                          <span className="block text-[10px] uppercase font-bold text-dark-400">Grand Total</span>
                          <span className="font-extrabold text-dark-900 dark:text-white">₹{order.grandTotal}</span>
                        </div>
                      </div>

                      {/* Map Location Details */}
                      <div className="space-y-4 text-xs text-dark-700 dark:text-dark-300">
                        {/* Restaurant Pick-up */}
                        <div className="flex gap-2">
                          <div className="h-2 w-2 rounded-full bg-brand-500 shrink-0 mt-1.5" />
                          <div>
                            <p className="font-bold text-dark-900 dark:text-white uppercase text-[10px]">Restaurant Pick-up</p>
                            <p className="font-semibold text-dark-700 dark:text-dark-300">{order.restaurant?.name}</p>
                            <p className="text-dark-400">{order.restaurant?.address?.street}, {order.restaurant?.address?.city}</p>
                          </div>
                        </div>

                        {/* Customer Drop-off */}
                        <div className="flex gap-2">
                          <div className="h-2 w-2 rounded-full bg-emerald-500 shrink-0 mt-1.5" />
                          <div>
                            <p className="font-bold text-dark-900 dark:text-white uppercase text-[10px]">Customer Drop-off</p>
                            <p className="font-semibold text-dark-700 dark:text-dark-300">{order.user?.name}</p>
                            <p className="text-dark-400">{order.deliveryAddress?.street}, {order.deliveryAddress?.city}</p>
                          </div>
                        </div>
                      </div>

                      {/* Action buttons */}
                      <div className="mt-6 border-t border-dark-100 dark:border-dark-850 pt-4 flex gap-3">
                        {!isAssignedToMe ? (
                          <button
                            onClick={() => handleAction(order._id, 'accept')}
                            className="rounded-full bg-emerald-500 hover:bg-emerald-600 px-6 py-2 text-xs font-bold text-white shadow transition-all"
                          >
                            Accept & Claim Job
                          </button>
                        ) : (
                          <>
                            {order.status === 'preparing' && (
                              <button
                                onClick={() => handleAction(order._id, 'out_for_delivery')}
                                className="rounded-full bg-indigo-500 hover:bg-indigo-600 px-6 py-2 text-xs font-bold text-white shadow transition-all"
                              >
                                Pick Up & Out for Delivery
                              </button>
                            )}
                            {order.status === 'out_for_delivery' && (
                              <button
                                onClick={() => handleAction(order._id, 'delivered')}
                                className="rounded-full bg-emerald-500 hover:bg-emerald-600 px-6 py-2 text-xs font-bold text-white shadow transition-all"
                              >
                                Mark as Delivered
                              </button>
                            )}
                          </>
                        )}
                        <a 
                          href={`tel:${order.user?.phone || '9876543210'}`}
                          className="rounded-full border border-dark-200 dark:border-dark-800 px-5 py-2 text-xs font-bold text-dark-700 dark:text-dark-300"
                        >
                          Call Client
                        </a>
                      </div>

                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right: History */}
          <div className="lg:col-span-4 rounded-3xl bg-white border border-dark-100 p-6 dark:bg-dark-900 dark:border-dark-800 shadow-sm">
            <h2 className="text-base font-bold text-dark-905 dark:text-white border-b border-dark-100 dark:border-dark-800 pb-4 mb-4">
              Earnings & History
            </h2>

            <div className="space-y-4">
              <div className="bg-emerald-50 p-4 rounded-2xl dark:bg-emerald-950/20 text-center border border-emerald-100/50">
                <span className="block text-[10px] uppercase font-bold text-emerald-600 dark:text-emerald-500">Delivered Orders</span>
                <span className="text-3xl font-black text-dark-900 dark:text-white">{pastJobs.length}</span>
              </div>

              <div className="max-h-60 overflow-y-auto space-y-3 scrollbar-none pr-1">
                {pastJobs.map((order) => (
                  <div key={order._id} className="flex justify-between items-center text-[10px] border-b border-dark-50 dark:border-dark-850 pb-2">
                    <div>
                      <p className="font-bold text-dark-800 dark:text-white">#{order._id.substr(-6).toUpperCase()}</p>
                      <p className="text-dark-400">{order.restaurant?.name}</p>
                    </div>
                    <span className="font-extrabold text-emerald-600">+₹{order.grandTotal}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      )}

    </div>
  );
}
