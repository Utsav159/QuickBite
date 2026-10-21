import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccess(true);
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-12">
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <h1 className="text-4xl font-extrabold text-dark-900 dark:text-white">Get in Touch</h1>
        <p className="text-dark-500 dark:text-dark-400 text-sm">
          Have queries, feedback, or need order support? Reach out and we'll reply shortly.
        </p>
      </div>

      <div className="flex justify-center">
        <Link to="/support" className="inline-flex items-center gap-2 rounded-full bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white shadow-md hover:bg-brand-600">
          <MessageCircle className="h-4 w-4" />
          Open live support chat
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start max-w-5xl mx-auto">
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-3xl bg-white border border-dark-100 p-6 dark:bg-dark-900 dark:border-dark-800 shadow-sm space-y-6">
            <h2 className="text-lg font-bold text-dark-900 dark:text-white">Support Channels</h2>
            
            <div className="flex gap-4 text-xs">
              <div className="p-2.5 rounded-full bg-brand-50 dark:bg-brand-950/20 text-brand-600 dark:text-brand-500 h-10 w-10 shrink-0 flex items-center justify-center">
                <Mail className="h-5 w-5" />
              </div>
              <div>
                <p className="font-bold text-dark-800 dark:text-white">Email Support</p>
                <p className="text-dark-400 mt-0.5">support@foodieexpress.com</p>
              </div>
            </div>

            <div className="flex gap-4 text-xs">
              <div className="p-2.5 rounded-full bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-500 h-10 w-10 shrink-0 flex items-center justify-center">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <p className="font-bold text-dark-800 dark:text-white">Phone Support</p>
                <p className="text-dark-400 mt-0.5">+91 98765 43210</p>
              </div>
            </div>

            <div className="flex gap-4 text-xs">
              <div className="p-2.5 rounded-full bg-blue-50 dark:bg-blue-950/20 text-blue-600 dark:text-blue-500 h-10 w-10 shrink-0 flex items-center justify-center">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <p className="font-bold text-dark-800 dark:text-white">Headquarters</p>
                <p className="text-dark-400 mt-0.5">56 Tech Parks, Indiranagar, Bangalore, IN</p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 rounded-3xl bg-white border border-dark-100 p-6 dark:bg-dark-900 dark:border-dark-800 shadow-sm">
          <h2 className="text-lg font-bold text-dark-900 dark:text-white mb-6 flex items-center gap-1.5">
            <MessageCircle className="h-5 w-5 text-brand-500" />
            Send a Message
          </h2>

          {success && (
            <div className="rounded-2xl bg-emerald-50 border border-emerald-100 p-4 text-sm text-emerald-600 font-semibold mb-6 dark:bg-emerald-950/10 dark:border-emerald-900/30 dark:text-emerald-400">
              Message sent successfully! We will contact you soon.
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-dark-500 mb-1.5">Name</label>
              <input 
                type="text" 
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full text-xs rounded-full border border-dark-200 bg-white py-3 px-4 focus:border-brand-500 focus:outline-none dark:border-dark-800 dark:bg-dark-950 dark:text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-dark-500 mb-1.5">Email</label>
              <input 
                type="email" 
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full text-xs rounded-full border border-dark-200 bg-white py-3 px-4 focus:border-brand-500 focus:outline-none dark:border-dark-800 dark:bg-dark-950 dark:text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-dark-500 mb-1.5">Message</label>
              <textarea 
                rows="4"
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full text-xs rounded-2xl border border-dark-200 bg-white py-3 px-4 focus:border-brand-500 focus:outline-none dark:border-dark-800 dark:bg-dark-950 dark:text-white"
              />
            </div>

            <button 
              type="submit"
              className="flex items-center gap-1.5 rounded-full bg-brand-500 hover:bg-brand-600 px-6 py-2.5 text-xs font-bold text-white shadow-md transition-all hover:scale-101"
            >
              <Send className="h-3.5 w-3.5" />
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

