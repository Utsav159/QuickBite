import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { fetchRestaurants, fetchCategories } from '../redux/restaurantSlice.js';
import RestaurantCard from '../components/RestaurantCard.jsx';
import Loader from '../components/Loader.jsx';
import { Search, ChevronRight, CheckCircle, Shield, Award } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Home() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [searchKeyword, setSearchKeyword] = useState('');

  const { restaurants, categories, loading } = useSelector((state) => state.restaurants);

  useEffect(() => {
    dispatch(fetchRestaurants());
    dispatch(fetchCategories());
  }, [dispatch]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchKeyword.trim()) {
      navigate(`/restaurants?search=${searchKeyword.trim()}`);
    }
  };

  const handleCategoryClick = (catId) => {
    navigate(`/restaurants?category=${catId}`);
  };

  return (
    <div className="pb-16">
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-50 to-rose-100/50 py-20 dark:from-dark-950 dark:to-brand-950/20 md:py-32">
        <div className="absolute inset-0 bg-grid-pattern opacity-10" />
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8 relative z-10">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl font-extrabold tracking-tight text-dark-900 dark:text-white sm:text-6xl"
          >
            Delicious Food Delivered to{' '}
            <span className="bg-gradient-to-r from-brand-600 to-rose-500 bg-clip-text text-transparent">
              Your Doorstep
            </span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="mx-auto mt-4 max-w-2xl text-base text-dark-600 dark:text-dark-400 sm:text-lg"
          >
            Choose from the widest range of cuisines and local favorites. Order fresh meals, track in real-time, and enjoy fast deliveries.
          </motion.p>

          {/* Search Form */}
          <motion.form 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            onSubmit={handleSearchSubmit}
            className="mx-auto mt-8 max-w-lg flex items-center bg-white rounded-full p-2 shadow-xl border border-dark-100 dark:bg-dark-900 dark:border-dark-800"
          >
            <Search className="mx-3 h-5 w-5 text-dark-400 shrink-0" />
            <input 
              type="text" 
              placeholder="Search for restaurants, foods, cuisines..."
              value={searchKeyword}
              onChange={(e) => setSearchKeyword(e.target.value)}
              className="w-full text-sm py-2 px-1 bg-transparent border-none outline-none focus:ring-0 dark:text-white"
            />
            <button 
              type="submit"
              className="rounded-full bg-brand-500 hover:bg-brand-600 px-6 py-2 text-sm font-bold text-white shadow transition-all shrink-0"
            >
              Search
            </button>
          </motion.form>
        </div>
      </section>

      {/* Categories Slider */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-extrabold text-dark-900 dark:text-white sm:text-3xl">In the mood for?</h2>
            <p className="text-sm text-dark-500 dark:text-dark-400">Explore by popular food categories</p>
          </div>
        </div>

        <div className="flex gap-6 overflow-x-auto pb-4 snap-x">
          {categories.map((cat) => (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              key={cat._id}
              onClick={() => handleCategoryClick(cat._id)}
              className="flex flex-col items-center shrink-0 snap-start focus:outline-none"
            >
              <div className="h-24 w-24 overflow-hidden rounded-full border-2 border-transparent hover:border-brand-500 transition-all shadow-md bg-white dark:bg-dark-900">
                <img src={cat.image} alt={cat.name} className="h-full w-full object-cover" />
              </div>
              <span className="mt-2 text-sm font-bold text-dark-800 dark:text-dark-200">{cat.name}</span>
            </motion.button>
          ))}
        </div>
      </section>

      {/* Featured Restaurants */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-extrabold text-dark-900 dark:text-white sm:text-3xl">Popular Restaurants</h2>
            <p className="text-sm text-dark-500 dark:text-dark-400">High-rated kitchens near you</p>
          </div>
          <button 
            onClick={() => navigate('/restaurants')}
            className="flex items-center gap-1 text-sm font-bold text-brand-500 hover:underline"
          >
            <span>See All</span>
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        {loading ? (
          <Loader />
        ) : (
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {restaurants.slice(0, 3).map((restaurant) => (
              <RestaurantCard key={restaurant._id} restaurant={restaurant} />
            ))}
          </div>
        )}
      </section>

      {/* Features Showcase */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 border-t border-dark-100 dark:border-dark-800 mt-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-2xl font-extrabold text-dark-900 dark:text-white sm:text-3xl">Why FoodieExpress?</h2>
          <p className="text-sm text-dark-500 mt-2">We strive to provide the best culinary delivery service through attention to details</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex flex-col items-center text-center p-6 bg-white rounded-3xl dark:bg-dark-900 border border-dark-100 dark:border-dark-800">
            <div className="rounded-full bg-brand-100 p-4 text-brand-600 dark:bg-brand-950/40 dark:text-brand-500">
              <Award className="h-8 w-8" />
            </div>
            <h3 className="mt-4 font-bold text-lg text-dark-900 dark:text-white">Top Quality Food</h3>
            <p className="mt-2 text-sm text-dark-500">Only high rated, clean, and certified restaurants allowed in our lists.</p>
          </div>
          <div className="flex flex-col items-center text-center p-6 bg-white rounded-3xl dark:bg-dark-900 border border-dark-100 dark:border-dark-800">
            <div className="rounded-full bg-emerald-100 p-4 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-500">
              <Shield className="h-8 w-8" />
            </div>
            <h3 className="mt-4 font-bold text-lg text-dark-900 dark:text-white">Super Fast Delivery</h3>
            <p className="mt-2 text-sm text-dark-500">Optimized routing rules to guarantee food arrives piping hot.</p>
          </div>
          <div className="flex flex-col items-center text-center p-6 bg-white rounded-3xl dark:bg-dark-900 border border-dark-100 dark:border-dark-800">
            <div className="rounded-full bg-blue-100 p-4 text-blue-600 dark:bg-blue-950/40 dark:text-blue-500">
              <CheckCircle className="h-8 w-8" />
            </div>
            <h3 className="mt-4 font-bold text-lg text-dark-900 dark:text-white">Live Tracking</h3>
            <p className="mt-2 text-sm text-dark-500">Track order stages and driver coordinates live via maps.</p>
          </div>
        </div>
      </section>

    </div>
  );
}
