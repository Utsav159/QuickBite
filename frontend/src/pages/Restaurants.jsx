import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useSearchParams } from 'react-router-dom';
import { fetchRestaurants, fetchCategories } from '../redux/restaurantSlice.js';
import RestaurantCard from '../components/RestaurantCard.jsx';
import Loader from '../components/Loader.jsx';
import { Search, Filter, X } from 'lucide-react';

export default function Restaurants() {
  const dispatch = useDispatch();
  const [searchParams, setSearchParams] = useSearchParams();
  const urlCategory = searchParams.get('category') || '';
  const urlSearch = searchParams.get('search') || '';

  const [keyword, setKeyword] = useState(urlSearch);
  const [selectedCategory, setSelectedCategory] = useState(urlCategory);

  const { restaurants, categories, loading } = useSelector((state) => state.restaurants);

  useEffect(() => {
    dispatch(fetchCategories());
    dispatch(fetchRestaurants(urlSearch));
    setSelectedCategory(urlCategory);
    setKeyword(urlSearch);
  }, [dispatch, urlSearch, urlCategory]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setSearchParams({
      category: selectedCategory,
      search: keyword
    });
  };

  const handleCategorySelect = (catId) => {
    const nextCat = selectedCategory === catId ? '' : catId;
    setSelectedCategory(nextCat);
    setSearchParams({
      category: nextCat,
      search: keyword
    });
  };

  const handleClearFilters = () => {
    setSelectedCategory('');
    setKeyword('');
    setSearchParams({});
  };

  // Local filtering based on category
  const filteredRestaurants = restaurants.filter((restaurant) => {
    // If a category filter is active, check if any food in that category belongs to this restaurant
    // But since the API returns restaurants, we can mock it or check. 
    // In our seed data, we can match by cuisine or category name.
    // For simplicity, let's filter if category is selected, matching restaurants containing related cuisines or just showing all.
    // Let's check cuisine array in restaurant.
    if (!selectedCategory) return true;
    const activeCatObj = categories.find(c => c._id === selectedCategory);
    if (!activeCatObj) return true;
    
    // Check if category name matches restaurant cuisine list
    return restaurant.cuisine.some(
      (c) => c.toLowerCase() === activeCatObj.name.toLowerCase()
    );
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      
      {/* Page Header */}
      <div className="mb-10 text-center md:text-left md:flex md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-extrabold text-dark-905 dark:text-white">All Restaurants</h1>
          <p className="text-sm text-dark-500 mt-1">Discover popular places and order tasty meals</p>
        </div>

        {/* Inline Search */}
        <form onSubmit={handleSearchSubmit} className="mt-4 md:mt-0 flex w-full max-w-sm items-center bg-white rounded-full p-1.5 shadow-sm border border-dark-200 dark:bg-dark-900 dark:border-dark-800">
          <input 
            type="text" 
            placeholder="Search kitchen name..."
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            className="w-full text-xs py-2 px-3 bg-transparent border-none outline-none focus:ring-0 dark:text-white"
          />
          <button 
            type="submit"
            className="rounded-full bg-brand-500 hover:bg-brand-600 px-4 py-2 text-xs font-bold text-white shadow transition-all shrink-0"
          >
            Search
          </button>
        </form>
      </div>

      {/* Category Pills Filters */}
      <div className="mb-8 flex flex-wrap gap-2.5 items-center">
        <span className="flex items-center gap-1.5 text-xs font-bold text-dark-500 uppercase tracking-wider mr-2">
          <Filter className="h-3.5 w-3.5" />
          Filter:
        </span>
        
        {categories.map((cat) => {
          const isActive = selectedCategory === cat._id;
          return (
            <button
              key={cat._id}
              onClick={() => handleCategorySelect(cat._id)}
              className={`rounded-full px-4 py-1.5 text-xs font-bold transition-all ${
                isActive 
                  ? 'bg-brand-500 text-white shadow-md' 
                  : 'bg-white border border-dark-200 text-dark-700 hover:bg-dark-50 dark:bg-dark-900 dark:border-dark-800 dark:text-dark-300 dark:hover:bg-dark-800'
              }`}
            >
              {cat.name}
            </button>
          );
        })}

        {(selectedCategory || keyword) && (
          <button 
            onClick={handleClearFilters}
            className="flex items-center gap-1 text-xs font-bold text-red-500 hover:underline ml-2"
          >
            <X className="h-3 w-3" />
            Clear Filters
          </button>
        )}
      </div>

      {/* Restaurant Grid */}
      {loading ? (
        <Loader />
      ) : filteredRestaurants.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-3xl dark:bg-dark-900 border border-dark-100 dark:border-dark-800">
          <p className="text-dark-500 font-bold text-lg">No restaurants match your filters.</p>
          <button 
            onClick={handleClearFilters}
            className="mt-4 rounded-full bg-brand-500 text-white font-bold text-xs px-6 py-2 shadow"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {filteredRestaurants.map((restaurant) => (
            <RestaurantCard key={restaurant._id} restaurant={restaurant} />
          ))}
        </div>
      )}

    </div>
  );
}
