import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchRestaurantById, fetchFoods, fetchCategories } from '../redux/restaurantSlice.js';
import FoodCard from '../components/FoodCard.jsx';
import Loader from '../components/Loader.jsx';
import { Star, Clock, Heart, ToggleLeft, ToggleRight, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function RestaurantDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();

  const [vegOnly, setVegOnly] = useState(false);
  const [selectedCat, setSelectedCat] = useState('');

  const { activeRestaurant, foods, categories, loading } = useSelector((state) => state.restaurants);

  useEffect(() => {
    dispatch(fetchRestaurantById(id));
    dispatch(fetchCategories());
    dispatch(fetchFoods({ restaurant: id }));
  }, [dispatch, id]);

  const toggleVegOnly = () => {
    setVegOnly(!vegOnly);
  };

  // Local filtering of food items
  const filteredFoods = foods.filter((food) => {
    if (vegOnly && !food.isVegetarian) return false;
    if (selectedCat && food.category?._id !== selectedCat && food.category !== selectedCat) return false;
    return true;
  });

  if (loading && !activeRestaurant) {
    return <Loader />;
  }

  if (!activeRestaurant) {
    return (
      <div className="text-center py-20">
        <h2 className="text-xl font-bold">Restaurant not found</h2>
        <Link to="/restaurants" className="mt-4 inline-block text-brand-500 hover:underline">
          Back to Restaurants
        </Link>
      </div>
    );
  }

  const { name, description, cuisine, rating, ratingCount, logo, banner, timing } = activeRestaurant;

  return (
    <div>
      {/* Banner */}
      <div className="relative h-64 md:h-96 w-full overflow-hidden">
        <img src={banner} alt={name} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-dark-950/40 to-transparent" />
        
        {/* Back Link */}
        <Link 
          to="/restaurants"
          className="absolute top-6 left-6 flex items-center justify-center rounded-full bg-white/90 p-2.5 text-dark-800 shadow backdrop-blur hover:scale-105 active:scale-95 transition-all dark:bg-dark-900/90 dark:text-white"
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>

        {/* Banner Details */}
        <div className="absolute bottom-8 left-0 right-0 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-white">
          <div className="flex items-end gap-6">
            <img 
              src={logo} 
              alt={name} 
              className="hidden sm:block h-24 w-24 rounded-3xl object-cover border-4 border-white/20 shadow-lg"
            />
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <h1 className="text-3xl font-extrabold md:text-4xl text-white">{name}</h1>
                <div className="flex items-center gap-1 rounded-full bg-amber-500 px-2.5 py-0.5 text-xs font-bold text-white shadow-sm">
                  <Star className="h-3.5 w-3.5 fill-current" />
                  <span>{rating || '0.0'}</span>
                </div>
              </div>
              <p className="mt-2 text-sm text-slate-200 max-w-2xl">{description}</p>
              <div className="mt-4 flex flex-wrap gap-4 text-xs font-semibold text-slate-300">
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4 text-brand-500" />
                  <span>{timing?.opens || '11:00 AM'} - {timing?.closes || '10:00 PM'}</span>
                </div>
                <span>•</span>
                <span>{cuisine.join(', ')}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main menu */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        
        {/* Toggles & Category filters */}
        <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-dark-200 pb-6 mb-8 dark:border-dark-800 gap-4">
          
          {/* Menu Categories Pills */}
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
            <button
              onClick={() => setSelectedCat('')}
              className={`rounded-full px-4 py-1.5 text-xs font-bold transition-all shrink-0 ${
                !selectedCat 
                  ? 'bg-brand-500 text-white shadow' 
                  : 'bg-white border border-dark-200 text-dark-700 dark:bg-dark-900 dark:border-dark-800 dark:text-dark-300'
              }`}
            >
              All Menu
            </button>
            {categories.map((cat) => (
              <button
                key={cat._id}
                onClick={() => setSelectedCat(cat._id)}
                className={`rounded-full px-4 py-1.5 text-xs font-bold transition-all shrink-0 ${
                  selectedCat === cat._id 
                    ? 'bg-brand-500 text-white shadow' 
                    : 'bg-white border border-dark-200 text-dark-700 dark:bg-dark-900 dark:border-dark-800 dark:text-dark-300'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Veg Only Toggle */}
          <button 
            onClick={toggleVegOnly}
            className="flex items-center gap-2 text-sm font-bold text-dark-700 dark:text-dark-300 self-start md:self-auto focus:outline-none"
          >
            <span>Vegitarian Only</span>
            {vegOnly ? (
              <ToggleRight className="h-7 w-7 text-emerald-500 fill-emerald-100 dark:fill-emerald-950/20" />
            ) : (
              <ToggleLeft className="h-7 w-7 text-dark-300" />
            )}
          </button>

        </div>

        {/* Food Cards Grid */}
        {filteredFoods.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl dark:bg-dark-900 border border-dark-100 dark:border-dark-800">
            <p className="text-dark-500 font-bold">No food items found matching your filter selection.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {filteredFoods.map((food) => (
              <FoodCard key={food._id} food={food} />
            ))}
          </div>
        )}

      </div>
    </div>
  );
}
