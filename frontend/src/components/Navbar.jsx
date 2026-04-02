import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { FiMenu, FiX, FiLogOut, FiHome, FiUpload, FiHardDrive, FiSettings, FiBarChart2, FiLock, FiUsers } from 'react-icons/fi';
import { useAuthStore } from '../store';

export default function Navbar() {
  const { user, token, logout } = useAuthStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const isActive = (path) => location.pathname === path;

  const studentLinks = [
    { label: 'Dashboard', path: '/dashboard', icon: FiHome },
    { label: 'Upload Project', path: '/upload', icon: FiUpload },
    { label: 'My Projects', path: '/my-projects', icon: FiHardDrive },
  ];

  const adminLinks = [
    { label: 'Dashboard', path: '/admin', icon: FiBarChart2 },
    { label: 'Projects', path: '/admin/projects', icon: FiHardDrive },
    { label: 'Users', path: '/admin/users', icon: FiSettings },
    { label: 'Faculties', path: '/admin/faculties', icon: FiSettings },
    { label: 'Departments', path: '/admin/departments', icon: FiSettings },
    { label: 'Settings', path: '/admin/settings', icon: FiLock },
    { label: 'Admin Management', path: '/admin/management', icon: FiUsers },
  ];

  const navLinks = user?.role === 'admin' ? adminLinks : studentLinks;

  return (
    <nav className="fixed top-0 left-0 right-0 bg-gradient-to-r from-primary-900 to-primary-800 shadow-lg z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center font-bold text-primary-900">
              IU
            </div>
            <span className="font-bold text-white hidden sm:inline">IUO FYP HUB</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {user ? (
              <>
                {navLinks.map(({ label, path, icon: Icon }) => (
                  <Link
                    key={path}
                    to={path}
                    className={`flex items-center space-x-1 px-4 py-2 rounded-lg transition-all ${
                      isActive(path)
                        ? 'bg-white text-primary-900'
                        : 'text-white hover:bg-primary-700'
                    }`}
                  >
                    <Icon size={18} />
                    <span>{label}</span>
                  </Link>
                ))}
              </>
            ) : (
              <>
                <Link
                  to="/search"
                  className={`px-4 py-2 rounded-lg transition-all ${
                    isActive('/search')
                      ? 'bg-white text-primary-900'
                      : 'text-white hover:bg-primary-700'
                  }`}
                >
                  Search
                </Link>
              </>
            )}
          </div>

          {/* Right Side */}
          <div className="flex items-center space-x-4">
            {user ? (
              <>
                <div className="hidden sm:flex items-center space-x-2 text-white">
                  <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center text-primary-900 font-bold text-sm">
                    {user.firstName?.[0]}{user.lastName?.[0]}
                  </div>
                  <span className="text-sm">{user.firstName}</span>
                </div>
                <button
                  onClick={handleLogout}
                  className="flex items-center space-x-2 text-white hover:text-secondary transition-colors"
                >
                  <FiLogOut size={20} />
                  <span className="hidden sm:inline">Logout</span>
                </button>
              </>
            ) : (
              <div className="hidden sm:flex space-x-2">
                <Link
                  to="/login"
                  className="px-4 py-2 text-white border border-white rounded-lg hover:bg-white hover:text-primary-900 transition-all"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 bg-secondary text-primary-900 rounded-lg hover:bg-yellow-500 transition-all font-semibold"
                >
                  Register
                </Link>
              </div>
            )}

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden text-white"
            >
              {mobileOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileOpen && (
          <div className="md:hidden pb-4 border-t border-primary-700">
            {user ? (
              <>
                {navLinks.map(({ label, path }) => (
                  <Link
                    key={path}
                    to={path}
                    className={`block px-4 py-2 text-sm ${
                      isActive(path)
                        ? 'bg-white text-primary-900'
                        : 'text-white hover:bg-primary-700'
                    }`}
                    onClick={() => setMobileOpen(false)}
                  >
                    {label}
                  </Link>
                ))}
                <button
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-2 text-white hover:bg-primary-700 text-sm"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/search"
                  className="block px-4 py-2 text-white hover:bg-primary-700 text-sm"
                  onClick={() => setMobileOpen(false)}
                >
                  Search
                </Link>
                <Link
                  to="/login"
                  className="block px-4 py-2 text-white hover:bg-primary-700 text-sm"
                  onClick={() => setMobileOpen(false)}
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="block px-4 py-2 text-white hover:bg-primary-700 text-sm"
                  onClick={() => setMobileOpen(false)}
                >
                  Register
                </Link>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
