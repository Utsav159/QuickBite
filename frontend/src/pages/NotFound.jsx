import React from 'react';
import { Link } from 'react-router-dom';
import { HelpCircle } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center text-center px-4">
      <HelpCircle className="h-16 w-16 text-brand-500 animate-bounce mb-4" />
      <h1 className="text-4xl font-extrabold text-dark-900 dark:text-white">404 - Page Not Found</h1>
      <p className="text-sm text-dark-500 mt-2 max-w-sm">
        The page you are looking for does not exist or has been relocated.
      </p>
      <Link to="/" className="mt-6 rounded-full bg-brand-500 text-white font-bold text-sm px-6 py-3 shadow hover:bg-brand-600 transition-colors">
        Go Back Home
      </Link>
    </div>
  );
}
