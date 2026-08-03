import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { registerUser, clearError } from '../redux/authSlice.js';
import { ArrowRight, User, Mail, Lock } from 'lucide-react';

export default function Register() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirect = searchParams.get('redirect') || '/';

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('user'); // default is user, user can select delivery / admin for testing

  const { userInfo, loading, error } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(clearError());
    if (userInfo) {
      navigate(redirect);
    }
  }, [userInfo, navigate, redirect, dispatch]);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(registerUser({ name, email, password, role }));
  };

  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center px-4 py-12 sm:px-6 lg:px-8 bg-slate-50 dark:bg-dark-950">
      <div className="w-full max-w-md space-y-8 rounded-3xl bg-white p-8 border border-dark-100 shadow-xl dark:bg-dark-900 dark:border-dark-800">
        
        {/* Title */}
        <div className="text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-dark-900 dark:text-white">
            Create Account
          </h2>
          <p className="mt-2 text-sm text-dark-500 dark:text-dark-400">
            Sign up to discover delicious menus nearby
          </p>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="rounded-xl bg-red-50 border border-red-100 p-3 text-sm text-red-600 font-semibold dark:bg-red-950/10 dark:border-red-900/30 dark:text-red-500">
            {error}
          </div>
        )}

        {/* Form */}
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-4">
            
            {/* Full Name */}
            <div>
              <label htmlFor="name" className="block text-xs font-bold text-dark-700 dark:text-dark-300 uppercase tracking-wider mb-2">
                Full Name
              </label>
              <div className="relative">
                <User className="absolute left-4 top-3.5 h-4.5 w-4.5 text-dark-400" />
                <input
                  id="name"
                  type="text"
                  required
                  placeholder="John Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-full border border-dark-200 bg-white py-3.5 pl-12 pr-4 text-sm focus:border-brand-500 focus:outline-none dark:border-dark-800 dark:bg-dark-950 dark:text-white"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-xs font-bold text-dark-700 dark:text-dark-300 uppercase tracking-wider mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-3.5 h-4.5 w-4.5 text-dark-400" />
                <input
                  id="email"
                  type="email"
                  required
                  placeholder="john@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-full border border-dark-200 bg-white py-3.5 pl-12 pr-4 text-sm focus:border-brand-500 focus:outline-none dark:border-dark-800 dark:bg-dark-950 dark:text-white"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className="block text-xs font-bold text-dark-700 dark:text-dark-300 uppercase tracking-wider mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-3.5 h-4.5 w-4.5 text-dark-400" />
                <input
                  id="password"
                  type="password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-full border border-dark-200 bg-white py-3.5 pl-12 pr-4 text-sm focus:border-brand-500 focus:outline-none dark:border-dark-800 dark:bg-dark-950 dark:text-white"
                />
              </div>
            </div>

            {/* Role selector (For testing / ease of evaluation) */}
            <div>
              <label className="block text-xs font-bold text-dark-700 dark:text-dark-300 uppercase tracking-wider mb-2">
                Register as (Demo Role Selection)
              </label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full rounded-full border border-dark-200 bg-white py-3.5 px-4 text-sm focus:border-brand-500 focus:outline-none dark:border-dark-800 dark:bg-dark-950 dark:text-white"
              >
                <option value="user">Customer</option>
                <option value="delivery">Delivery Partner</option>
                <option value="admin">System Admin</option>
              </select>
            </div>

          </div>

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-brand-500 py-3.5 text-sm font-bold text-white shadow-lg hover:bg-brand-600 disabled:opacity-50 transition-all hover:scale-101"
          >
            {loading ? 'Creating Account...' : 'Sign Up'}
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>

        <div className="text-center text-sm text-dark-500 dark:text-dark-400 mt-6">
          Already have an account?{' '}
          <Link to={`/login?redirect=${redirect}`} className="font-bold text-brand-500 hover:underline">
            Login Here
          </Link>
        </div>

      </div>
    </div>
  );
}
