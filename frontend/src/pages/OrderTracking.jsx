import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchOrderById, updateOrderStatusRealtime } from '../redux/orderSlice.js';
import Loader from '../components/Loader.jsx';
import { Check, Clock, User, Phone, MapPin, CheckCircle, Shield } from 'lucide-react';
import { io } from 'socket.io-client';

export default function OrderTracking() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const [socket, setSocket] = useState(null);

  const { activeOrder, loading } = useSelector((state) => state.orders);

  useEffect(() => {
    dispatch(fetchOrderById(id));

    // Connect socket
    const socketConnection = io(window.location.origin);
    setSocket(socketConnection);

    socketConnection.emit('join', id);

    socketConnection.on('orderStatusUpdate', (data) => {
      console.log('Realtime Order status update:', data);
      dispatch(updateOrderStatusRealtime(data));
      // Re-fetch to get delivery partner details if updated
      dispatch(fetchOrderById(id));
    });

    return () => {
      socketConnection.disconnect();
    };
  }, [dispatch, id]);

  if (loading && !activeOrder) {
    return <Loader />;
  }

  if (!activeOrder) {
    return (
      <div className="text-center py-20">
        <h2 className="text-xl font-bold">Order not found</h2>
      </div>
    );
  }

  const { restaurant, items, grandTotal, deliveryAddress, status, deliveryPartner } = activeOrder;

  const steps = [
    { label: 'Order Confirmed', status: 'placed', desc: 'We have received your order' },
    { label: 'Cooking & Preparing', status: 'preparing', desc: 'The kitchen is preparing your meal' },
    { label: 'Out for Delivery', status: 'out_for_delivery', desc: 'Our rider is delivering your order' },
    { label: 'Arrived & Delivered', status: 'delivered', desc: 'Enjoy your delicious hot food!' }
  ];

  const getStepIndex = (currentStatus) => {
    switch (currentStatus) {
      case 'placed': return 0;
      case 'preparing': return 1;
      case 'out_for_delivery': return 2;
      case 'delivered': return 3;
      default: return 0;
    }
  };

  const activeIndex = getStepIndex(status);

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="rounded-3xl bg-white border border-dark-100 p-6 md:p-8 dark:bg-dark-900 dark:border-dark-800 shadow-xl">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-dark-100 dark:border-dark-850 pb-6 mb-8 gap-4">
          <div>
            <span className="text-xs font-extrabold text-brand-500 uppercase tracking-widest">Live Order Tracking</span>
            <h1 className="text-2xl font-extrabold text-dark-900 dark:text-white mt-1">Order #{activeOrder._id.substr(-6).toUpperCase()}</h1>
            <p className="text-xs text-dark-400 mt-0.5">From: {restaurant?.name}</p>
          </div>
          <div className="bg-brand-50 border border-brand-100 px-4 py-2 rounded-2xl dark:bg-brand-950/20 dark:border-brand-900/40 text-right shrink-0">
            <span className="block text-[10px] uppercase font-bold text-brand-600 dark:text-brand-500">Amount Paid</span>
            <span className="text-xl font-black text-dark-900 dark:text-white">₹{grandTotal}</span>
          </div>
        </div>

        {/* Timeline */}
        <div className="relative pl-8 md:pl-0 md:flex md:justify-between items-start mb-12 gap-4">
          {/* Timeline Connector Line */}
          <div className="absolute top-0 left-4 md:left-auto md:right-0 md:w-full md:h-1 bg-dark-100 dark:bg-dark-800 h-full w-1 md:top-5 z-0" />
          <div 
            className="absolute top-0 left-4 md:left-auto md:right-0 md:h-1 bg-brand-500 w-1 md:top-5 z-0 transition-all duration-1000"
            style={{ 
              height: window.innerWidth < 768 ? `${(activeIndex / 3) * 100}%` : '4px',
              width: window.innerWidth >= 768 ? `${(activeIndex / 3) * 100}%` : '4px'
            }}
          />

          {steps.map((step, idx) => {
            const isCompleted = idx <= activeIndex;
            const isActive = idx === activeIndex;

            return (
              <div key={step.status} className="relative mb-8 md:mb-0 md:flex-1 flex md:flex-col items-center text-left md:text-center z-10">
                
                {/* Circle Indicator */}
                <div 
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 transition-all ${
                    isCompleted 
                      ? 'bg-brand-500 border-brand-500 text-white shadow-lg shadow-brand-500/10' 
                      : 'bg-white border-dark-250 text-dark-400 dark:bg-dark-950 dark:border-dark-800'
                  } ${isActive ? 'ring-4 ring-brand-100 dark:ring-brand-950' : ''}`}
                >
                  {isCompleted ? <Check className="h-5 w-5" /> : <Clock className="h-4 w-4" />}
                </div>

                {/* Details */}
                <div className="ml-4 md:ml-0 md:mt-4">
                  <h3 className={`font-bold text-sm ${isCompleted ? 'text-dark-900 dark:text-white' : 'text-dark-400'}`}>
                    {step.label}
                  </h3>
                  <p className="text-[10px] text-dark-500 dark:text-dark-400 mt-0.5 max-w-[160px] md:mx-auto">
                    {step.desc}
                  </p>
                </div>

              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-dark-100 dark:border-dark-850 pt-8">
          
          {/* Address and instructions */}
          <div className="space-y-4">
            <h3 className="font-bold text-sm text-dark-900 dark:text-white uppercase tracking-wider">Delivery Details</h3>
            <div className="flex gap-2.5 text-xs text-dark-700 dark:text-dark-300">
              <MapPin className="h-4.5 w-4.5 text-brand-500 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold uppercase text-[10px] text-brand-600 mb-0.5">{deliveryAddress?.title}</p>
                <p>{deliveryAddress?.street}</p>
                <p className="text-dark-400">{deliveryAddress?.city}, {deliveryAddress?.state} - {deliveryAddress?.postalCode}</p>
              </div>
            </div>
          </div>

          {/* Delivery Partner */}
          <div className="space-y-4">
            <h3 className="font-bold text-sm text-dark-900 dark:text-white uppercase tracking-wider">Delivery Partner</h3>
            {deliveryPartner ? (
              <div className="flex items-center gap-4 bg-dark-50 dark:bg-dark-950 p-4 rounded-2xl border border-dark-150 dark:border-dark-850">
                <div className="rounded-full bg-brand-100 p-2.5 text-brand-600 dark:bg-brand-950 dark:text-brand-500">
                  <User className="h-5 w-5" />
                </div>
                <div className="flex-grow">
                  <p className="font-bold text-xs text-dark-850 dark:text-white">{deliveryPartner.name}</p>
                  <p className="text-[10px] text-dark-400">Rider ID: {deliveryPartner._id.substr(-6).toUpperCase()}</p>
                </div>
                <a 
                  href={`tel:${deliveryPartner.phone || '9876543210'}`}
                  className="rounded-full bg-white p-2.5 shadow hover:scale-105 border border-dark-200 text-brand-500 dark:bg-dark-900 dark:border-dark-800"
                >
                  <Phone className="h-4 w-4" />
                </a>
              </div>
            ) : (
              <div className="flex items-center gap-3 bg-dark-50 dark:bg-dark-950 p-4 rounded-2xl border border-dark-150 dark:border-dark-850 text-xs text-dark-500">
                <Clock className="h-4 w-4 animate-pulse text-brand-500" />
                <span>Rider is being assigned by the kitchen...</span>
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
