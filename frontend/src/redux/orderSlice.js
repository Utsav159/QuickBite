import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import { clearCart } from './cartSlice.js';

const initialState = {
  orders: [],
  activeOrder: null,
  deliveryOrders: [],
  loading: false,
  error: null
};

export const placeOrder = createAsyncThunk(
  'orders/place',
  async (orderData, { getState, dispatch, rejectWithValue }) => {
    try {
      const { auth } = getState();
      const config = {
        headers: { Authorization: `Bearer ${auth.userInfo.token}` }
      };
      const response = await axios.post('/api/orders', orderData, config);
      dispatch(clearCart());
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

export const fetchMyOrders = createAsyncThunk(
  'orders/fetchMy',
  async (_, { getState, rejectWithValue }) => {
    try {
      const { auth } = getState();
      const config = {
        headers: { Authorization: `Bearer ${auth.userInfo.token}` }
      };
      const response = await axios.get('/api/orders/myorders', config);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

export const fetchOrderById = createAsyncThunk(
  'orders/fetchById',
  async (id, { getState, rejectWithValue }) => {
    try {
      const { auth } = getState();
      const config = {
        headers: { Authorization: `Bearer ${auth.userInfo.token}` }
      };
      const response = await axios.get(`/api/orders/${id}`, config);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

// Delivery Partner actions
export const fetchDeliveryOrders = createAsyncThunk(
  'orders/fetchDelivery',
  async (_, { getState, rejectWithValue }) => {
    try {
      const { auth } = getState();
      const config = {
        headers: { Authorization: `Bearer ${auth.userInfo.token}` }
      };
      const response = await axios.get('/api/orders/delivery', config);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

export const updateDeliveryJob = createAsyncThunk(
  'orders/updateJob',
  async ({ orderId, action }, { getState, rejectWithValue }) => {
    try {
      const { auth } = getState();
      const config = {
        headers: { Authorization: `Bearer ${auth.userInfo.token}` }
      };
      const response = await axios.put(`/api/orders/${orderId}/delivery`, { action }, config);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

export const updateOrderStatus = createAsyncThunk(
  'orders/updateStatus',
  async ({ orderId, status }, { getState, rejectWithValue }) => {
    try {
      const { auth } = getState();
      const config = {
        headers: { Authorization: `Bearer ${auth.userInfo.token}` }
      };
      const response = await axios.put(`/api/orders/${orderId}`, { status }, config);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

const orderSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {
    clearActiveOrder: (state) => {
      state.activeOrder = null;
    },
    updateOrderStatusRealtime: (state, action) => {
      const { orderId, status, deliveryPartner } = action.payload;
      if (state.activeOrder && state.activeOrder._id === orderId) {
        state.activeOrder.status = status;
        if (deliveryPartner) state.activeOrder.deliveryPartner = deliveryPartner;
      }
      const orderIndex = state.orders.findIndex(o => o._id === orderId);
      if (orderIndex > -1) {
        state.orders[orderIndex].status = status;
      }
    }
  },
  extraReducers: (builder) => {
    builder
      // Place Order
      .addCase(placeOrder.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(placeOrder.fulfilled, (state, action) => {
        state.loading = false;
        state.activeOrder = action.payload;
      })
      .addCase(placeOrder.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Fetch My Orders
      .addCase(fetchMyOrders.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchMyOrders.fulfilled, (state, action) => {
        state.loading = false;
        state.orders = action.payload;
      })
      // Fetch By ID
      .addCase(fetchOrderById.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchOrderById.fulfilled, (state, action) => {
        state.loading = false;
        state.activeOrder = action.payload;
      })
      // Fetch Delivery jobs
      .addCase(fetchDeliveryOrders.fulfilled, (state, action) => {
        state.deliveryOrders = action.payload;
      })
      // Update delivery jobs
      .addCase(updateDeliveryJob.fulfilled, (state, action) => {
        const index = state.deliveryOrders.findIndex(o => o._id === action.payload._id);
        if (index > -1) {
          state.deliveryOrders[index] = action.payload;
        }
        if (state.activeOrder && state.activeOrder._id === action.payload._id) {
          state.activeOrder = action.payload;
        }
      });
  }
});

export const { clearActiveOrder, updateOrderStatusRealtime } = orderSlice.actions;
export default orderSlice.reducer;
