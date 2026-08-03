import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Clock } from 'lucide-react';

export default function RestaurantCard({ restaurant }) {
  const { _id, name, description, cuisine, rating, logo, banner, timing } = restaurant;

  return (
    <Link 
      to={`/restaurant/${_id}`}
      className="group block overflow-hidden rounded-3xl bg-white shadow-sm border border-dark-100 dark:bg-dark-900 dark:border-dark-800 transition-all card-hover"
    >
      <div className="relative aspect-video overflow-hidden">
        <img 
          src={banner} 
          alt={name} 
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" 
          loading="lazy"
        />
        {/* Timing Overlay */}
        <div className="absolute bottom-3 left-3 flex items-center gap-1 rounded-full bg-dark-950/80 px-2.5 py-1 text-[10px] font-bold text-white backdrop-blur-sm">
          <Clock className="h-3 w-3 text-brand-500" />
          <span>{timing?.opens || '11:00 AM'} - {timing?.closes || '11:00 PM'}</span>
        </div>
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between">
          <h3 className="text-lg font-bold text-dark-900 dark:text-white group-hover:text-brand-500 transition-colors">
            {name}
          </h3>
          <div className="flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 text-xs font-bold text-amber-600 dark:bg-amber-950/20 dark:text-amber-500">
            <Star className="h-3.5 w-3.5 fill-current" />
            <span>{rating || '0.0'}</span>
          </div>
        </div>
        <p className="mt-1.5 text-xs text-dark-500 dark:text-dark-400 line-clamp-2">
          {description}
        </p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {cuisine.map((c) => (
            <span 
              key={c} 
              className="rounded-full bg-dark-100 px-2.5 py-0.5 text-[10px] font-semibold text-dark-700 dark:bg-dark-800 dark:text-dark-300"
            >
              {c}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
