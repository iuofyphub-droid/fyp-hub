import React from 'react';
import { FiAlertTriangle } from 'react-icons/fi';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null
    };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
    this.setState({
      error: error,
      errorInfo: errorInfo
    });
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-50 flex items-center justify-center px-4">
          <div className="text-center max-w-md">
            <div className="mb-8">
              <FiAlertTriangle className="w-16 h-16 text-red-500 mx-auto mb-4" />
              <h1 className="text-3xl font-bold text-red-900 mb-3">Oops! Something Went Wrong</h1>
              <p className="text-gray-600 text-lg">
                An unexpected error has occurred. Please try refreshing the page.
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6 mb-6 text-left max-h-64 overflow-auto">
              {process.env.NODE_ENV === 'development' && (
                <>
                  <h3 className="font-bold text-red-900 mb-2">Error Details (Development Only):</h3>
                  <pre className="text-xs bg-gray-100 p-3 rounded text-gray-800 overflow-auto whitespace-pre-wrap break-words">
                    {this.state.error && this.state.error.toString()}
                    {this.state.errorInfo && this.state.errorInfo.componentStack}
                  </pre>
                </>
              )}
              {process.env.NODE_ENV !== 'development' && (
                <p className="text-gray-600">
                  Our team has been notified of this issue. Please try refreshing the page or contact support if the problem persists.
                </p>
              )}
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
              <button
                onClick={() => window.location.reload()}
                className="px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-lg transition-colors"
              >
                Refresh Page
              </button>
              <button
                onClick={() => window.location.href = '/'}
                className="px-6 py-3 bg-gradient-to-r from-primary-900 to-primary-800 hover:opacity-90 text-white font-semibold rounded-lg transition-opacity"
              >
                Go Home
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
