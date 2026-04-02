import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { FiArrowLeft, FiHome } from 'react-icons/fi';

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="mb-8">
          <h1 className="text-9xl font-bold text-primary-900 opacity-20 mb-2">404</h1>
          <h2 className="text-4xl font-bold text-primary-900 mb-3">Page Not Found</h2>
          <p className="text-gray-600 text-lg">
            Sorry, the page you're looking for doesn't exist or has been moved.
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <svg 
            className="w-16 h-16 text-gray-400 mx-auto mb-4" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p className="text-gray-500 mb-6">
            This might have been a temporary issue. Try going back or returning to the home page.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
            <button
              onClick={() => navigate(-1)}
              className="flex items-center justify-center gap-2 px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold rounded-lg transition-colors"
            >
              <FiArrowLeft size={20} />
              Go Back
            </button>
            <Link
              to="/"
              className="flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-primary-900 to-primary-800 hover:opacity-90 text-white font-semibold rounded-lg transition-opacity"
            >
              <FiHome size={20} />
              Home
            </Link>
          </div>
        </div>

        <p className="text-sm text-gray-500">
          If you believe this is a mistake, please <Link to="/contact" className="text-primary-900 font-semibold hover:text-secondary transition-colors">contact support</Link>
        </p>
      </div>
    </div>
  );
}
