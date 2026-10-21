import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../redux/authSlice.js';
import { useTheme } from '../context/ThemeContext.jsx';
import { ShoppingBag, Sun, Moon, LogOut, User, Menu, X, Bell, Heart, LayoutDashboard } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar({ onCartToggle }) {
  const { darkMode, toggleTheme } = useTheme();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notifDropdownOpen, setNotifDropdownOpen] = useState(false);

  const { userInfo } = useSelector((state) => state.auth);
  const { cartItems } = useSelector((state) => state.cart);

  const totalCartQty = cartItems.reduce((sum, item) => sum + item.qty, 0);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
    setMobileMenuOpen(false);
  };

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Restaurants', path: '/restaurants' },
    { label: 'About', path: '/about' },
    { label: 'Contact', path: '/contact' }
  ];

  return (
    <nav className="sticky top-0 z-40 w-full glass transition-colors duration-300 shadow-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <span className="bg-gradient-to-r from-brand-600 to-rose-500 bg-clip-text text-2xl font-extrabold tracking-tight text-transparent">
              FoodieExpress
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.path}
                className="text-sm font-medium text-dark-700 hover:text-brand-500 dark:text-dark-300 dark:hover:text-brand-500 transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right Action Icons */}
          <div className="hidden md:flex items-center gap-6">
            
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="rounded-full p-2 text-dark-700 hover:bg-dark-100 dark:text-dark-300 dark:hover:bg-dark-800 transition-colors"
              aria-label="Toggle Theme"
            >
              {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>

            {/* Notifications */}
            {userInfo && (
              <div className="relative">
                <button
                  onClick={() => setNotifDropdownOpen(!notifDropdownOpen)}
                  className="rounded-full p-2 text-dark-700 hover:bg-dark-100 dark:text-dark-300 dark:hover:bg-dark-800 transition-colors relative"
                >
                  <Bell className="h-5 w-5" />
                  <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-brand-500" />
                </button>

                <AnimatePresence>
                  {notifDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute right-0 mt-2 w-80 rounded-2xl border border-dark-200 bg-white p-4 shadow-xl dark:border-dark-800 dark:bg-dark-900"
                    >
                      <h4 className="font-bold text-dark-900 dark:text-white mb-2">Recent Notifications</h4>
                      <div className="space-y-2 text-xs text-dark-700 dark:text-dark-300">
                        <div className="border-b border-dark-100 pb-2 dark:border-dark-800">
                          <p className="font-semibold text-brand-500">Order Placed Successfully!</p>
                          <p className="text-[10px] text-dark-300">Your pizza is being prepared.</p>
                        </div>
                        <div>
                          <p className="font-semibold">30% OFF Coupon Available!</p>
                          <p className="text-[10px] text-dark-300">Use code SUPER30 at checkout.</p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}

            {/* Wishlist */}
            {userInfo && (
              <Link
                to="/wishlist"
                className="rounded-full p-2 text-dark-700 hover:bg-dark-100 dark:text-dark-300 dark:hover:bg-dark-800 transition-colors"
              >
                <Heart className="h-5 w-5" />
              </Link>
            )}

            {/* Cart Icon */}
            <button
              onClick={onCartToggle}
              className="rounded-full p-2 text-dark-700 hover:bg-dark-100 dark:text-dark-300 dark:hover:bg-dark-800 transition-colors relative"
            >
              <ShoppingBag className="h-5 w-5" />
              {totalCartQty > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-brand-500 text-[10px] font-bold text-white">
                  {totalCartQty}
                </span>
              )}
            </button>

            {/* User Dropdown/Auth Buttons */}
            {userInfo ? (
              <div className="flex items-center gap-4">
                
                {/* Admin/Delivery Dashboard Link */}
                {userInfo.role === 'admin' && (
                  <Link
                    to="/admin"
                    className="flex items-center gap-1 text-xs font-semibold text-brand-600 hover:text-brand-700 bg-brand-100 dark:bg-brand-800/20 dark:text-brand-500 py-1.5 px-3 rounded-full"
                  >
                    <LayoutDashboard className="h-3.5 w-3.5" />
                    Admin
                  </Link>
                )}
                {userInfo.role === 'delivery' && (
                  <Link
                    to="/delivery"
                    className="flex items-center gap-1 text-xs font-semibold text-emerald-600 hover:text-emerald-700 bg-emerald-100 dark:bg-emerald-800/20 dark:text-emerald-500 py-1.5 px-3 rounded-full"
                  >
                    <LayoutDashboard className="h-3.5 w-3.5" />
                    Delivery
                  </Link>
                )}

                <Link to="/profile" className="flex items-center gap-2 text-dark-700 hover:text-brand-500 dark:text-dark-300 dark:hover:text-brand-500">
                  <User className="h-5 w-5" />
                  <span className="text-sm font-medium">{userInfo.name.split(' ')[0]}</span>
                </Link>

                <button
                  onClick={handleLogout}
                  className="rounded-full p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 transition-colors"
                  title="Logout"
                >
                  <LogOut className="h-5 w-5" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link
                  to="/login"
                  className="text-sm font-medium text-dark-700 hover:text-brand-500 dark:text-dark-300"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="rounded-full bg-brand-500 px-4 py-2 text-sm font-semibold text-white shadow-md hover:bg-brand-600 transition-all hover:scale-102"
                >
                  Register
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Buttons */}
          <div className="flex items-center gap-4 md:hidden">
            <button
              onClick={onCartToggle}
              className="rounded-full p-2 text-dark-700 hover:bg-dark-100 dark:text-dark-300 dark:hover:bg-dark-800 relative"
            >
              <ShoppingBag className="h-5 w-5" />
              {totalCartQty > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-brand-500 text-[10px] font-bold text-white">
                  {totalCartQty}
                </span>
              )}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="rounded-full p-2 text-dark-700 hover:bg-dark-100 dark:text-dark-300 dark:hover:bg-dark-800"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-dark-100 bg-white dark:border-dark-800 dark:bg-dark-900 px-4 py-4 space-y-3"
          >
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className="block text-base font-semibold text-dark-700 hover:text-brand-500 dark:text-dark-300"
              >
                {link.label}
              </Link>
            ))}

            <div className="h-px bg-dark-100 dark:bg-dark-800 my-2" />

            <div className="flex items-center justify-between py-2">
              <span className="text-sm text-dark-700 dark:text-dark-300">Toggle Theme</span>
              <button
                onClick={toggleTheme}
                className="rounded-full p-2 bg-dark-100 dark:bg-dark-800 text-dark-700 dark:text-dark-300"
              >
                {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </button>
            </div>

            {userInfo ? (
              <div className="space-y-3 pt-2">
                <Link
                  to="/profile"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-base font-semibold text-dark-700 dark:text-dark-300"
                >
                  My Profile ({userInfo.name})
                </Link>
                {userInfo.role === 'admin' && (
                  <Link
                    to="/admin"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block text-base font-semibold text-brand-600 dark:text-brand-500"
                  >
                    Admin Dashboard
                  </Link>
                )}
                {userInfo.role === 'delivery' && (
                  <Link
                    to="/delivery"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block text-base font-semibold text-emerald-600 dark:text-emerald-500"
                  >
                    Delivery Partner Dashboard
                  </Link>
                )}
                <button
                  onClick={handleLogout}
                  className="flex w-full items-center justify-center gap-2 rounded-full border border-red-200 py-2.5 text-sm font-bold text-red-500 hover:bg-red-50 dark:border-red-900/40"
                >
                  <LogOut className="h-4 w-4" />
                  Logout
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3 pt-2">
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center rounded-full border border-dark-200 py-2.5 text-sm font-semibold text-dark-700 dark:border-dark-800 dark:text-dark-300"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center rounded-full bg-brand-500 py-2.5 text-sm font-bold text-white shadow-md hover:bg-brand-600"
                >
                  Register
                </Link>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
