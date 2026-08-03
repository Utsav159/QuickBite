import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { fetchMyOrders } from '../redux/orderSlice.js';
import Loader from '../components/Loader.jsx';
import { ShoppingBag, ChevronRight, Clock, AlertCircle } from 'lucide-react';

export default function Orders() {
  const dispatch = useDispatch();
  const { orders, loading, error } = useSelector((state) => state.orders);

  useEffect(() => {
    dispatch(fetchMyOrders());
  }, [dispatch]);

  const getStatusStyle = (status) => {
    switch (status) {
      case 'placed': return 'bg-blue-50 text-blue-600 border-blue-100 dark:bg-blue-950/20 dark:text-blue-500';
      case 'preparing': return 'bg-amber-50 text-amber-600 border-amber-100 dark:bg-amber-950/20 dark:text-amber-500';
      case 'out_for_delivery': return 'bg-purple-50 text-purple-600 border-purple-100 dark:bg-purple-950/20 dark:text-purple-500';
      case 'delivered': return 'bg-emerald-50 text-emerald-600 border-emerald-100 dark:bg-emerald-950/20 dark:text-emerald-500';
      case 'cancelled': return 'bg-red-50 text-red-600 border-red-100 dark:bg-red-950/20 dark:text-red-500';
      default: return 'bg-dark-100 text-dark-600 border-dark-200';
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-extrabold text-dark-905 dark:text-white mb-8">Order History</h1>

      {loading ? (
        <Loader />
      ) : orders.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-3xl dark:bg-dark-900 border border-dark-100 dark:border-dark-800">
          <ShoppingBag className="h-16 w-16 text-dark-200 dark:text-dark-700 mx-auto mb-4" />
          <p className="text-dark-500 font-bold">You haven't placed any orders yet.</p>
          <Link to="/restaurants" className="mt-4 inline-block rounded-full bg-brand-500 text-white font-bold text-xs px-6 py-2.5 shadow">
            Order Tasty Food
          </Link>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => (
            <div 
              key={order._id}
              className="rounded-3xl bg-white border border-dark-100 p-6 dark:bg-dark-900 dark:border-dark-800 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6 hover:shadow-md transition-shadow"
            >
              <div className="flex-grow space-y-3">
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="font-bold text-base text-dark-900 dark:text-white">
                    {order.restaurant?.name || 'Restaurant'}
                  </h3>
                  <span className={`rounded-full border px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider ${getStatusStyle(order.status)}`}>
                    {order.status}
                  </span>
                </div>
                
                <p className="text-xs text-dark-400">
                  Ordered on {new Date(order.createdAt).toLocaleDateString(undefined, { dateStyle: 'medium' })}
                </p>
                
                <div className="text-xs text-dark-700 dark:text-dark-300">
                  {order.items.map(item => `${item.name} x ${item.qty}`).join(', ')}
                </div>
              </div>

              <div className="flex md:flex-col items-baseline justify-between md:items-end gap-2 shrink-0 border-t border-dark-100 md:border-t-0 pt-4 md:pt-0 dark:border-dark-850">
                <div>
                  <span className="block text-[10px] uppercase font-bold text-dark-400">Total Bill</span>
                  <span className="text-lg font-black text-dark-900 dark:text-white">₹{order.grandTotal}</span>
                </div>

                <Link 
                  to={`/order/track/${order._id}`}
                  className="flex items-center gap-1 text-xs font-bold text-brand-500 hover:underline md:mt-2"
                >
                  <span>Track / Details</span>
                  <ChevronRight className="h-4 w-4" />
                </Link>
              </div>

            </div>
          ))}
        </div>
      )}
    </div>
  );
}
