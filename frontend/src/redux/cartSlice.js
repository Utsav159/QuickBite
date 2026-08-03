import { createSlice } from '@reduxjs/toolkit';

const storedCart = localStorage.getItem('cartItems') 
  ? JSON.parse(localStorage.getItem('cartItems')) 
  : [];

const storedRestaurant = localStorage.getItem('cartRestaurant')
  ? JSON.parse(localStorage.getItem('cartRestaurant'))
  : null;

const storedCoupon = localStorage.getItem('appliedCoupon')
  ? JSON.parse(localStorage.getItem('appliedCoupon'))
  : null;

const initialState = {
  cartItems: storedCart,
  cartRestaurant: storedRestaurant, // the restaurant ID currently active in cart
  coupon: storedCoupon,
  deliveryFee: 40,
  taxRate: 0.05, // 5% GST
  totals: {
    subtotal: 0,
    tax: 0,
    discount: 0,
    grandTotal: 0
  }
};

const calculateTotals = (state) => {
  const subtotal = state.cartItems.reduce((sum, item) => sum + (item.price * item.qty), 0);
  
  let discount = 0;
  if (state.coupon) {
    if (state.coupon.discountType === 'percentage') {
      discount = (subtotal * state.coupon.discountAmount) / 100;
    } else {
      discount = state.coupon.discountAmount;
    }
  }

  const tax = Math.round((subtotal - discount) * state.taxRate);
  const delivery = subtotal > 0 ? state.deliveryFee : 0;
  const grandTotal = Math.max(0, subtotal - discount + tax + delivery);

  state.totals = {
    subtotal,
    tax,
    discount,
    grandTotal
  };

  localStorage.setItem('cartItems', JSON.stringify(state.cartItems));
  if (state.cartRestaurant) {
    localStorage.setItem('cartRestaurant', JSON.stringify(state.cartRestaurant));
  } else {
    localStorage.removeItem('cartRestaurant');
  }
  if (state.coupon) {
    localStorage.setItem('appliedCoupon', JSON.stringify(state.coupon));
  } else {
    localStorage.removeItem('appliedCoupon');
  }
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const { foodId, name, price, image, restaurantId } = action.payload;

      // Check if item is from a different restaurant
      if (state.cartRestaurant && state.cartRestaurant !== restaurantId) {
        // Clear cart for the new restaurant
        state.cartItems = [];
        state.coupon = null;
      }
      
      state.cartRestaurant = restaurantId;

      const existingItem = state.cartItems.find(item => item.foodId === foodId);
      if (existingItem) {
        existingItem.qty += 1;
      } else {
        state.cartItems.push({ foodId, name, price, qty: 1, image, restaurantId });
      }

      calculateTotals(state);
    },
    removeFromCart: (state, action) => {
      const foodId = action.payload;
      state.cartItems = state.cartItems.filter(item => item.foodId !== foodId);
      
      if (state.cartItems.length === 0) {
        state.cartRestaurant = null;
        state.coupon = null;
      }
      
      calculateTotals(state);
    },
    updateQuantity: (state, action) => {
      const { foodId, qty } = action.payload;
      const item = state.cartItems.find(item => item.foodId === foodId);
      if (item) {
        item.qty = qty;
        if (item.qty <= 0) {
          state.cartItems = state.cartItems.filter(i => i.foodId !== foodId);
        }
      }

      if (state.cartItems.length === 0) {
        state.cartRestaurant = null;
        state.coupon = null;
      }

      calculateTotals(state);
    },
    applyCouponCode: (state, action) => {
      state.coupon = action.payload;
      calculateTotals(state);
    },
    removeCouponCode: (state) => {
      state.coupon = null;
      calculateTotals(state);
    },
    clearCart: (state) => {
      state.cartItems = [];
      state.cartRestaurant = null;
      state.coupon = null;
      state.totals = { subtotal: 0, tax: 0, discount: 0, grandTotal: 0 };
      localStorage.removeItem('cartItems');
      localStorage.removeItem('cartRestaurant');
      localStorage.removeItem('appliedCoupon');
    }
  }
});

// Run totals calculation on startup
initialState.cartItems.length && (() => {
  const subtotal = initialState.cartItems.reduce((sum, item) => sum + (item.price * item.qty), 0);
  let discount = 0;
  if (initialState.coupon) {
    if (initialState.coupon.discountType === 'percentage') {
      discount = (subtotal * initialState.coupon.discountAmount) / 100;
    } else {
      discount = initialState.coupon.discountAmount;
    }
  }
  const tax = Math.round((subtotal - discount) * initialState.taxRate);
  const delivery = subtotal > 0 ? initialState.deliveryFee : 0;
  initialState.totals = {
    subtotal,
    tax,
    discount,
    grandTotal: Math.max(0, subtotal - discount + tax + delivery)
  };
})();

export const { addToCart, removeFromCart, updateQuantity, applyCouponCode, removeCouponCode, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
