import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart, updateQuantity } from '../redux/cartSlice.js';
import { Star, Leaf, AlertCircle } from 'lucide-react';
import { toggleWishlist } from '../redux/authSlice.js';
import { Heart } from 'lucide-react';

export default function FoodCard({ food }) {
  const { _id, name, description, price, image, rating, isVegetarian, restaurant } = food;
  const dispatch = useDispatch();
  
  const { cartItems } = useSelector(state => state.cart);
  const { wishlist, userInfo } = useSelector(state => state.auth);

  const cartItem = cartItems.find(item => item.foodId === _id);
  const isInWishlist = wishlist?.includes(_id);

  const handleAdd = () => {
    dispatch(addToCart({
      foodId: _id,
      name,
      price,
      image,
      restaurantId: restaurant?._id || restaurant
    }));
  };

  const handleQtyChange = (newQty) => {
    dispatch(updateQuantity({ foodId: _id, qty: newQty }));
  };

  const handleWishlistToggle = (e) => {
    e.preventDefault();
    if (!userInfo) return alert('Please login to manage wishlist');
    dispatch(toggleWishlist(_id));
  };

  return (
    <div className="group relative flex flex-col justify-between overflow-hidden rounded-3xl bg-white shadow-sm border border-dark-100 dark:bg-dark-900 dark:border-dark-800 transition-all card-hover p-4">
      
      {/* Wishlist button */}
      {userInfo && (
        <button 
          onClick={handleWishlistToggle}
          className="absolute top-6 right-6 z-10 rounded-full bg-white/80 p-2 text-dark-700 backdrop-blur-sm shadow hover:scale-105 active:scale-95 transition-all dark:bg-dark-950/80 dark:text-dark-300"
        >
          <Heart className={`h-4.5 w-4.5 ${isInWishlist ? 'fill-red-500 text-red-500' : ''}`} />
        </button>
      )}

      <div>
        <div className="relative aspect-square overflow-hidden rounded-2xl bg-dark-50 dark:bg-dark-800">
          <img 
            src={image} 
            alt={name} 
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
          {/* Veg/Non-Veg Badge */}
          <div className="absolute bottom-3 left-3 rounded bg-white p-1 shadow-sm dark:bg-dark-950">
            <span className={`block h-3.5 w-3.5 rounded-full border-2 ${isVegetarian ? 'bg-emerald-500 border-emerald-100' : 'bg-red-500 border-red-100'}`} />
          </div>
        </div>

        <div className="mt-4">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-bold text-dark-900 dark:text-white text-base group-hover:text-brand-500 transition-colors">
              {name}
            </h3>
            <div className="flex items-center gap-0.5 text-xs text-amber-500 shrink-0 mt-0.5">
              <Star className="h-3.5 w-3.5 fill-current" />
              <span className="font-bold text-dark-700 dark:text-dark-300">{rating || '0.0'}</span>
            </div>
          </div>
          <p className="mt-1.5 text-xs text-dark-500 dark:text-dark-400 line-clamp-2">
            {description}
          </p>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between gap-4">
        <span className="text-lg font-extrabold text-dark-950 dark:text-white">
          ₹{price}
        </span>

        {cartItem ? (
          <div className="flex items-center gap-3 rounded-full border border-brand-500 bg-brand-50 px-2 py-1 text-sm font-bold text-brand-600 dark:bg-brand-950/20 dark:text-brand-500">
            <button 
              onClick={() => handleQtyChange(cartItem.qty - 1)}
              className="px-2 py-0.5 hover:scale-110 active:scale-90 transition-transform"
            >
              -
            </button>
            <span className="w-4 text-center">{cartItem.qty}</span>
            <button 
              onClick={() => handleQtyChange(cartItem.qty + 1)}
              className="px-2 py-0.5 hover:scale-110 active:scale-90 transition-transform"
            >
              +
            </button>
          </div>
        ) : (
          <button
            onClick={handleAdd}
            className="rounded-full bg-brand-500 hover:bg-brand-600 px-5 py-1.5 text-xs font-bold text-white shadow hover:scale-102 transition-all"
          >
            Add
          </button>
        )}
      </div>

    </div>
  );
}
