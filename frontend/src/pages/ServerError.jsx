import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { FiArrowLeft, FiHome, FiRefreshCw } from 'react-icons/fi';

export default function ServerError() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-50 flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="mb-8">
          <h1 className="text-9xl font-bold text-red-900 opacity-20 mb-2">500</h1>
          <h2 className="text-4xl font-bold text-red-900 mb-3">Server Error</h2>
          <p className="text-gray-600 text-lg">
            Something went wrong on our end. We're working to fix it.
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <svg 
            className="w-16 h-16 text-red-400 mx-auto mb-4" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4v2m0 0v2m0-6v-2m0-6h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p className="text-gray-500 mb-6">
            Our team has been notified of this issue and is investigating. Please try again in a few moments.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
            <button
              onClick={() => window.location.reload()}
              className="flex items-center justify-center gap-2 px-6 py-3 bg-blue-100 hover:bg-blue-200 text-blue-800 font-semibold rounded-lg transition-colors"
            >
              <FiRefreshCw size={20} />
              Retry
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

        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
          <p className="text-sm text-yellow-800">
            <strong>Error Code:</strong> 500 Internal Server Error
          </p>
          <p className="text-xs text-yellow-700 mt-1">
            If this problem persists, please contact support with this error code.
          </p>
        </div>

        <p className="text-sm text-gray-500">
          Status: <Link to="/" className="text-primary-900 font-semibold hover:text-secondary transition-colors">Check status page</Link>
        </p>
      </div>
    </div>
  );
}
