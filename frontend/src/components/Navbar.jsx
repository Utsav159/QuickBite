import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

// Layout components
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import CartSidebar from './components/CartSidebar.jsx';

// Pages
import Home from './pages/Home.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Restaurants from './pages/Restaurants.jsx';
import RestaurantDetails from './pages/RestaurantDetails.jsx';
import Checkout from './pages/Checkout.jsx';
import Orders from './pages/Orders.jsx';
import OrderTracking from './pages/OrderTracking.jsx';
import Profile from './pages/Profile.jsx';
import Wishlist from './pages/Wishlist.jsx';
import AdminDashboard from './pages/AdminDashboard.jsx';
import DeliveryDashboard from './pages/DeliveryDashboard.jsx';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';
import SupportChat from './pages/SupportChat.jsx';
import NotFound from './pages/NotFound.jsx';

// Route Guards
const ProtectedRoute = ({ children }) => {
  const { userInfo } = useSelector((state) => state.auth);
  return userInfo ? children : <Navigate to="/login" replace />;
};

const AdminRoute = ({ children }) => {
  const { userInfo } = useSelector((state) => state.auth);
  return userInfo && userInfo.role === 'admin' ? children : <Navigate to="/" replace />;
};

const DeliveryRoute = ({ children }) => {
  const { userInfo } = useSelector((state) => state.auth);
  return userInfo && (userInfo.role === 'delivery' || userInfo.role === 'admin') 
    ? children 
    : <Navigate to="/" replace />;
};

export default function App() {
  const [cartOpen, setCartOpen] = useState(false);

  return (
    <Router>
      <div className="flex min-h-screen flex-col bg-slate-50 text-slate-800 dark:bg-dark-950 dark:text-slate-200 transition-colors duration-300">
        
        {/* Navigation Bar */}
        <Navbar onCartToggle={() => setCartOpen(!cartOpen)} />

        {/* Cart Overlay Sidebar */}
        <CartSidebar isOpen={cartOpen} onClose={() => setCartOpen(false)} />

        {/* Main Content Area */}
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/restaurants" element={<Restaurants />} />
            <Route path="/restaurant/:id" element={<RestaurantDetails />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/support" element={
              <ProtectedRoute>
                <SupportChat />
              </ProtectedRoute>
            } />

            {/* Protected Client Routes */}
            <Route path="/checkout" element={
              <ProtectedRoute>
                <Checkout />
              </ProtectedRoute>
            } />
            <Route path="/orders" element={
              <ProtectedRoute>
                <Orders />
              </ProtectedRoute>
            } />
            <Route path="/order/track/:id" element={
              <ProtectedRoute>
                <OrderTracking />
              </ProtectedRoute>
            } />
            <Route path="/profile" element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            } />
            <Route path="/wishlist" element={
              <ProtectedRoute>
                <Wishlist />
              </ProtectedRoute>
            } />

            {/* Admin Management Dashboard */}
            <Route path="/admin/*" element={
              <AdminRoute>
                <AdminDashboard />
              </AdminRoute>
            } />

            {/* Delivery Operations Dashboard */}
            <Route path="/delivery" element={
              <DeliveryRoute>
                <DeliveryDashboard />
              </DeliveryRoute>
            } />

            {/* 404 Route */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>

        {/* Standard Footer */}
        <Footer />
      </div>
    </Router>
  );
}
