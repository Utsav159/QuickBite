import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchFoods } from '../redux/restaurantSlice.js';
import { fetchUserProfile } from '../redux/authSlice.js';
import FoodCard from '../components/FoodCard.jsx';
import Loader from '../components/Loader.jsx';
import { Heart, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Wishlist() {
  const dispatch = useDispatch();
  const { wishlist } = useSelector((state) => state.auth);
  const { foods, loading } = useSelector((state) => state.restaurants);

  useEffect(() => {
    dispatch(fetchUserProfile());
    dispatch(fetchFoods());
  }, [dispatch]);

  const wishlistFoods = foods.filter(food => wishlist?.includes(food._id));

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-extrabold text-dark-900 dark:text-white mb-8 flex items-center gap-2">
        <Heart className="h-7 w-7 text-red-500 fill-red-500" />
        My Favorites
      </h1>

      {loading ? (
        <Loader />
      ) : wishlistFoods.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-3xl dark:bg-dark-900 border border-dark-100 dark:border-dark-800">
          <Heart className="h-16 w-16 text-dark-200 dark:text-dark-700 mx-auto mb-4" />
          <p className="text-dark-500 font-bold">Your wishlist is empty.</p>
          <p className="text-xs text-dark-400 mt-1">Tap the heart on foods to save them here</p>
          <Link to="/restaurants" className="mt-6 inline-block rounded-full bg-brand-500 text-white font-bold text-xs px-6 py-2.5 shadow">
            Explore Menu Items
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {wishlistFoods.map((food) => (
            <FoodCard key={food._id} food={food} />
          ))}
        </div>
      )}
    </div>
  );
}
