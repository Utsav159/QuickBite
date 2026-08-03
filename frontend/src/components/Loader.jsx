import React from 'react';

export default function Loader() {
  return (
    <div className="flex min-h-[400px] w-full items-center justify-center">
      <div className="relative flex items-center justify-center">
        <div className="h-16 w-16 animate-spin rounded-full border-4 border-dark-200 border-t-brand-500 dark:border-dark-800"></div>
        <span className="absolute text-[10px] font-bold tracking-wider text-brand-500 uppercase animate-pulse">
          Loading
        </span>
      </div>
    </div>
  );
}
