import React from 'react';
import { FiMail, FiPhone, FiMapPin } from 'react-icons/fi';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-r from-primary-900 to-primary-800 text-white mt-16 border-t-4 border-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Official University Branding */}
          <div className="flex flex-col items-center md:items-start">
            <div className="mb-4 bg-white rounded-lg p-3">
              <img 
                src="/assets/iuo-logo.png" 
                alt="Igbinedion University Okada Official Seal" 
                className="h-24 w-24 object-contain"
              />
            </div>
            <h3 className="text-lg font-bold text-center md:text-left">
              Igbinedion University Okada
            </h3>
            <p className="text-sm text-gray-300 mt-1 text-center md:text-left">
              FYP Hub - Knowledge & Excellence
            </p>
            <p className="text-xs text-gray-400 mt-2 text-center md:text-left">
              Est. 1999
            </p>
          </div>

          {/* Contact Information */}
          <div>
            <h4 className="text-lg font-bold mb-4">Contact</h4>
            <div className="space-y-3 text-sm text-gray-300">
              <div className="flex items-start space-x-3">
                <FiMapPin size={18} className="text-secondary flex-shrink-0 mt-1" />
                <span>Igbinedion University<br />Okada, Edo State, Nigeria</span>
              </div>
              <div className="flex items-center space-x-3">
                <FiPhone size={18} className="text-secondary flex-shrink-0" />
                <span>+234 7069467099</span>
              </div>
              <div className="flex items-center space-x-3">
                <FiMail size={18} className="text-secondary flex-shrink-0" />
                <span>iuofyphub@gmail.com</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>
                <a href="/" className="hover:text-secondary transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="/search" className="hover:text-secondary transition-colors">
                  Browse Projects
                </a>
              </li>
              <li>
                <a href="https://iuokada.edu.ng/" className="hover:text-secondary transition-colors" target="_blank" rel="noopener noreferrer">
                  University Website
                </a>
              </li>
              <li>
                <a href="/contact" className="hover:text-secondary transition-colors">
                  Support
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-primary-700 py-6"></div>

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-300">
          <div>
            <p>
              &copy; {currentYear} <span className="font-semibold">Igbinedion University</span> - All Rights Reserved
            </p>
            <p className="text-xs text-gray-400 mt-1">
              IUO FYP HUB v1.0.0 | Built for academic excellence
            </p>
          </div>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-secondary transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-secondary transition-colors">
              Terms of Service
            </a>
            <a href="#" className="hover:text-secondary transition-colors">
              Accessibility
            </a>
          </div>
        </div>

        {/* University Branding Badge */}
        <div className="mt-8 pt-6 border-t border-primary-700 text-center">
          <p className="text-xs text-gray-400">
            This is an official platform of <strong>Igbinedion University, Okada</strong> | Est. 1999
          </p>
          <div className="mt-3 flex justify-center items-center space-x-2">
            <div className="w-8 h-8 bg-secondary rounded-full opacity-50"></div>
            <span className="text-xs text-gray-400">Powered by IUO FYP HUB</span>
            <div className="w-8 h-8 bg-secondary rounded-full opacity-50"></div>
          </div>
        </div>
      </div>
    </footer>
  );
}
