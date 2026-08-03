import React from 'react';
import { Shield, Sparkles, Clock, MapPin } from 'lucide-react';

export default function About() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-16">
      
      {/* Intro */}
      <section className="text-center max-w-3xl mx-auto space-y-4">
        <h1 className="text-4xl font-extrabold text-dark-900 dark:text-white sm:text-5xl">About FoodieExpress</h1>
        <p className="text-dark-500 dark:text-dark-400 text-base sm:text-lg">
          Connecting hungry food lovers with their favorite local kitchens. Delivering freshness, variety and smiles.
        </p>
      </section>

      {/* Hero Banner Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center border-t border-dark-100 dark:border-dark-800 pt-16">
        <img 
          src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80" 
          alt="Food Selection" 
          className="rounded-3xl shadow-lg aspect-video object-cover"
        />
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-dark-950 dark:text-white">Our Mission</h2>
          <p className="text-sm text-dark-500 leading-relaxed">
            Founded in 2026, FoodieExpress has revolutionized the food delivery ecosystem. We partner with handpicked local culinarians to curate menus that offer exceptional tastes while maintaining strict standards of hygiene.
          </p>
          <p className="text-sm text-dark-500 leading-relaxed">
            Through real-time logistics optimization, we ensure your meals leave the pans and reach your tables in minutes.
          </p>
        </div>
      </section>

      {/* Core Values */}
      <section className="border-t border-dark-100 dark:border-dark-800 pt-16">
        <h2 className="text-2xl font-bold text-center text-dark-950 dark:text-white mb-10">Our Core Principles</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="p-6 rounded-2xl bg-white border border-dark-100 dark:bg-dark-900 dark:border-dark-800 text-center space-y-3">
            <div className="p-3 bg-brand-100 dark:bg-brand-950/20 text-brand-600 dark:text-brand-500 rounded-full inline-block">
              <Sparkles className="h-6 w-6" />
            </div>
            <h3 className="font-bold text-sm text-dark-900 dark:text-white">Gourmet Taste</h3>
            <p className="text-xs text-dark-400">Strict restaurant selection policies focusing on exquisite taste.</p>
          </div>
          <div className="p-6 rounded-2xl bg-white border border-dark-100 dark:bg-dark-900 dark:border-dark-800 text-center space-y-3">
            <div className="p-3 bg-emerald-100 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-500 rounded-full inline-block">
              <Shield className="h-6 w-6" />
            </div>
            <h3 className="font-bold text-sm text-dark-900 dark:text-white">Hygiene Check</h3>
            <p className="text-xs text-dark-400">Routine kitchen audits ensuring maximum hygiene and safety checks.</p>
          </div>
          <div className="p-6 rounded-2xl bg-white border border-dark-100 dark:bg-dark-900 dark:border-dark-800 text-center space-y-3">
            <div className="p-3 bg-blue-100 dark:bg-blue-950/20 text-blue-600 dark:text-blue-500 rounded-full inline-block">
              <Clock className="h-6 w-6" />
            </div>
            <h3 className="font-bold text-sm text-dark-900 dark:text-white">Punctuality</h3>
            <p className="text-xs text-dark-400">Intelligent dispatch systems yielding fast deliveries.</p>
          </div>
          <div className="p-6 rounded-2xl bg-white border border-dark-100 dark:bg-dark-900 dark:border-dark-800 text-center space-y-3">
            <div className="p-3 bg-amber-100 dark:bg-amber-950/20 text-amber-600 dark:text-amber-500 rounded-full inline-block">
              <MapPin className="h-6 w-6" />
            </div>
            <h3 className="font-bold text-sm text-dark-900 dark:text-white">Locality Focused</h3>
            <p className="text-xs text-dark-400">Promoting and scaling local small-business eateries and cafes.</p>
          </div>
        </div>
      </section>

    </div>
  );
}
