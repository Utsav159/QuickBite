import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const initialState = {
  restaurants: [],
  categories: [],
  foods: [],
  activeRestaurant: null,
  loading: false,
  error: null
};

export const fetchRestaurants = createAsyncThunk(
  'restaurants/fetchAll',
  async (keyword = '', { rejectWithValue }) => {
    try {
      const response = await axios.get(`/api/restaurants?keyword=${keyword}`);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

export const fetchCategories = createAsyncThunk(
  'restaurants/fetchCategories',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get('/api/categories');
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

export const fetchFoods = createAsyncThunk(
  'restaurants/fetchFoods',
  async (filters = {}, { rejectWithValue }) => {
    try {
      const { category, restaurant, isVegetarian, keyword } = filters;
      let url = '/api/foods?';
      if (category) url += `category=${category}&`;
      if (restaurant) url += `restaurant=${restaurant}&`;
      if (isVegetarian !== undefined) url += `isVegetarian=${isVegetarian}&`;
      if (keyword) url += `keyword=${keyword}&`;

      const response = await axios.get(url);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

export const fetchRestaurantById = createAsyncThunk(
  'restaurants/fetchById',
  async (id, { rejectWithValue }) => {
    try {
      const response = await axios.get(`/api/restaurants/${id}`);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

const restaurantSlice = createSlice({
  name: 'restaurants',
  initialState,
  reducers: {
    clearActiveRestaurant: (state) => {
      state.activeRestaurant = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // Fetch Restaurants
      .addCase(fetchRestaurants.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchRestaurants.fulfilled, (state, action) => {
        state.loading = false;
        state.restaurants = action.payload;
      })
      .addCase(fetchRestaurants.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Fetch Categories
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.categories = action.payload;
      })
      // Fetch Foods
      .addCase(fetchFoods.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchFoods.fulfilled, (state, action) => {
        state.loading = false;
        state.foods = action.payload;
      })
      // Fetch Restaurant ID
      .addCase(fetchRestaurantById.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchRestaurantById.fulfilled, (state, action) => {
        state.loading = false;
        state.activeRestaurant = action.payload;
      });
  }
});

export const { clearActiveRestaurant } = restaurantSlice.actions;
export default restaurantSlice.reducer;
