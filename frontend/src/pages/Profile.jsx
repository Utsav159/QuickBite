import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchUserProfile, updateUserProfile, addAddress, deleteAddress } from '../redux/authSlice.js';
import Loader from '../components/Loader.jsx';
import { User, Mail, Phone, Lock, MapPin, Trash2, Plus, AlertCircle, CheckCircle } from 'lucide-react';

export default function Profile() {
  const dispatch = useDispatch();
  const { userInfo, profile, addresses, loading } = useSelector((state) => state.auth);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [addressTitle, setAddressTitle] = useState('Home');
  const [street, setStreet] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [postalCode, setPostalCode] = useState('');

  const [notif, setNotif] = useState({ error: '', success: '' });

  useEffect(() => {
    dispatch(fetchUserProfile());
  }, [dispatch]);

  useEffect(() => {
    if (profile) {
      setName(profile.name || '');
      setEmail(profile.email || '');
      setPhone(profile.phone || '');
    }
  }, [profile]);

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    setNotif({ error: '', success: '' });

    if (password && password !== confirmPassword) {
      return setNotif({ error: 'Passwords do not match', success: '' });
    }

    try {
      const data = { name, email, phone };
      if (password) data.password = password;

      await dispatch(updateUserProfile(data)).unwrap();
      setNotif({ error: '', success: 'Profile updated successfully!' });
      setPassword('');
      setConfirmPassword('');
    } catch (err) {
      setNotif({ error: err || 'Failed to update profile', success: '' });
    }
  };

  const handleAddressAdd = async (e) => {
    e.preventDefault();
    setNotif({ error: '', success: '' });

    if (!street || !city || !state || !postalCode) {
      return setNotif({ error: 'Please enter all address details', success: '' });
    }

    try {
      await dispatch(addAddress({
        title: addressTitle,
        street,
        city,
        state,
        postalCode
      })).unwrap();
      setNotif({ error: '', success: 'Address added successfully!' });
      setStreet('');
      setCity('');
      setState('');
      setPostalCode('');
    } catch (err) {
      setNotif({ error: err || 'Failed to add address', success: '' });
    }
  };

  const handleAddressDelete = async (id) => {
    setNotif({ error: '', success: '' });
    try {
      await dispatch(deleteAddress(id)).unwrap();
      setNotif({ error: '', success: 'Address removed successfully!' });
    } catch (err) {
      setNotif({ error: err || 'Failed to remove address', success: '' });
    }
  };

  if (loading && !profile) {
    return <Loader />;
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-extrabold text-dark-900 dark:text-white mb-8">My Account</h1>

      {notif.error && (
        <div className="rounded-2xl bg-red-50 border border-red-100 p-4 text-sm text-red-600 font-semibold mb-6 flex items-center gap-2 dark:bg-red-950/10 dark:border-red-900/30 dark:text-red-500">
          <AlertCircle className="h-5 w-5 shrink-0" />
          <span>{notif.error}</span>
        </div>
      )}
      {notif.success && (
        <div className="rounded-2xl bg-emerald-50 border border-emerald-100 p-4 text-sm text-emerald-600 font-semibold mb-6 flex items-center gap-2 dark:bg-emerald-950/10 dark:border-emerald-900/30 dark:text-emerald-500">
          <CheckCircle className="h-5 w-5 shrink-0" />
          <span>{notif.success}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Profile Settings */}
        <div className="lg:col-span-6 rounded-3xl bg-white border border-dark-100 p-6 dark:bg-dark-900 dark:border-dark-800 shadow-sm">
          <h2 className="text-lg font-bold text-dark-900 dark:text-white flex items-center gap-2 border-b border-dark-100 dark:border-dark-800 pb-4 mb-6">
            <User className="h-5 w-5 text-brand-500" />
            Profile Details
          </h2>

          <form onSubmit={handleProfileUpdate} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-dark-500 mb-1.5">Full Name</label>
              <div className="relative">
                <User className="absolute left-4 top-3 h-4 w-4 text-dark-400" />
                <input 
                  type="text" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full text-xs rounded-full border border-dark-200 bg-white py-3 pl-12 pr-4 focus:border-brand-500 focus:outline-none dark:border-dark-800 dark:bg-dark-950 dark:text-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-dark-500 mb-1.5">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-3 h-4 w-4 text-dark-400" />
                <input 
                  type="email" 
                  disabled
                  value={email}
                  className="w-full text-xs rounded-full border border-dark-200 bg-dark-50 py-3 pl-12 pr-4 dark:border-dark-800 dark:bg-dark-950 text-dark-400"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-dark-500 mb-1.5">Phone Number</label>
              <div className="relative">
                <Phone className="absolute left-4 top-3 h-4 w-4 text-dark-400" />
                <input 
                  type="text" 
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Enter phone number"
                  className="w-full text-xs rounded-full border border-dark-200 bg-white py-3 pl-12 pr-4 focus:border-brand-500 focus:outline-none dark:border-dark-800 dark:bg-dark-950 dark:text-white"
                />
              </div>
            </div>

            <div className="h-px bg-dark-100 dark:bg-dark-800 my-4" />

            <div>
              <label className="block text-xs font-bold text-dark-500 mb-1.5">New Password (Leave blank to keep current)</label>
              <div className="relative">
                <Lock className="absolute left-4 top-3 h-4 w-4 text-dark-400" />
                <input 
                  type="password" 
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full text-xs rounded-full border border-dark-200 bg-white py-3 pl-12 pr-4 focus:border-brand-500 focus:outline-none dark:border-dark-800 dark:bg-dark-950 dark:text-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-dark-500 mb-1.5">Confirm New Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-3 h-4 w-4 text-dark-400" />
                <input 
                  type="password" 
                  placeholder="••••••••"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full text-xs rounded-full border border-dark-200 bg-white py-3 pl-12 pr-4 focus:border-brand-500 focus:outline-none dark:border-dark-800 dark:bg-dark-950 dark:text-white"
                />
              </div>
            </div>

            <button 
              type="submit"
              className="rounded-full bg-brand-500 hover:bg-brand-600 px-6 py-2.5 text-xs font-bold text-white shadow-md transition-all hover:scale-101"
            >
              Update Profile
            </button>
          </form>
        </div>

        {/* Address Book */}
        <div className="lg:col-span-6 space-y-8">
          
          {/* Addresses list */}
          <div className="rounded-3xl bg-white border border-dark-100 p-6 dark:bg-dark-900 dark:border-dark-800 shadow-sm">
            <h2 className="text-lg font-bold text-dark-900 dark:text-white flex items-center gap-2 border-b border-dark-100 dark:border-dark-800 pb-4 mb-6">
              <MapPin className="h-5 w-5 text-brand-500" />
              Address Book
            </h2>

            {addresses.length === 0 ? (
              <p className="text-xs text-dark-500">No addresses saved. Add one below.</p>
            ) : (
              <div className="space-y-4">
                {addresses.map((addr) => (
                  <div key={addr._id} className="flex justify-between items-center p-4 border border-dark-200 dark:border-dark-800 rounded-2xl">
                    <div>
                      <span className="text-[10px] font-bold text-brand-500 uppercase tracking-wider block mb-0.5">{addr.title}</span>
                      <p className="text-xs font-semibold text-dark-800 dark:text-white">{addr.street}</p>
                      <p className="text-[10px] text-dark-400 mt-0.5">{addr.city}, {addr.state} - {addr.postalCode}</p>
                    </div>
                    <button 
                      onClick={() => handleAddressDelete(addr._id)}
                      className="rounded-full p-2 hover:bg-red-50 text-red-500 dark:hover:bg-red-950/20 transition-colors"
                      title="Delete Address"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Add Address Form */}
          <div className="rounded-3xl bg-white border border-dark-100 p-6 dark:bg-dark-900 dark:border-dark-800 shadow-sm">
            <h3 className="font-bold text-sm text-dark-900 dark:text-white border-b border-dark-100 dark:border-dark-800 pb-4 mb-4 flex items-center gap-1.5">
              <Plus className="h-4 w-4 text-brand-500" />
              Add New Address
            </h3>

            <form onSubmit={handleAddressAdd} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-dark-500 mb-1">Title (e.g. Home, Work)</label>
                  <input 
                    type="text" 
                    value={addressTitle}
                    onChange={(e) => setAddressTitle(e.target.value)}
                    className="w-full text-xs rounded-full border border-dark-200 bg-white py-2.5 px-4 focus:border-brand-500 focus:outline-none dark:border-dark-800 dark:bg-dark-950 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-dark-500 mb-1">Postal Code</label>
                  <input 
                    type="text" 
                    required
                    value={postalCode}
                    placeholder="560001"
                    onChange={(e) => setPostalCode(e.target.value)}
                    className="w-full text-xs rounded-full border border-dark-200 bg-white py-2.5 px-4 focus:border-brand-500 focus:outline-none dark:border-dark-800 dark:bg-dark-950 dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-dark-500 mb-1">Street Address</label>
                <input 
                  type="text" 
                  required
                  placeholder="Flat No, Building Name, Street Name"
                  value={street}
                  onChange={(e) => setStreet(e.target.value)}
                  className="w-full text-xs rounded-full border border-dark-200 bg-white py-2.5 px-4 focus:border-brand-500 focus:outline-none dark:border-dark-800 dark:bg-dark-950 dark:text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-dark-500 mb-1">City</label>
                  <input 
                    type="text" 
                    required
                    placeholder="Bangalore"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full text-xs rounded-full border border-dark-200 bg-white py-2.5 px-4 focus:border-brand-500 focus:outline-none dark:border-dark-800 dark:bg-dark-950 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-dark-500 mb-1">State</label>
                  <input 
                    type="text" 
                    required
                    placeholder="Karnataka"
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    className="w-full text-xs rounded-full border border-dark-200 bg-white py-2.5 px-4 focus:border-brand-500 focus:outline-none dark:border-dark-800 dark:bg-dark-950 dark:text-white"
                  />
                </div>
              </div>

              <button 
                type="submit"
                className="rounded-full bg-brand-500 hover:bg-brand-600 px-6 py-2.5 text-xs font-bold text-white shadow-md transition-all hover:scale-101"
              >
                Save Address
              </button>
            </form>
          </div>

        </div>

      </div>
    </div>
  );
}
