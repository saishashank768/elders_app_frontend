import { useState } from 'react';
import { Bell, MapPin, User, LogOut, Menu, X } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@hooks/useAuth';
import clsx from 'clsx';

export const Navbar = ({ showSearch = true }) => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [city, setCity] = useState('Bangalore');

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="sticky top-0 z-40 bg-white shadow-subtle border-b border-neutral-200">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 flex-shrink-0">
            <div className="w-8 h-8 md:w-10 md:h-10 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
              <span className="text-white font-poppins font-bold text-lg">E</span>
            </div>
            <span className="hidden sm:inline font-poppins font-bold text-xl text-primary">
              Elders
            </span>
          </Link>

          {/* Center - City Selector (Desktop) */}
          <div className="hidden md:flex items-center gap-2 flex-1 justify-center max-w-xs">
            <MapPin className="w-4 h-4 text-secondary" />
            <select
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="px-3 py-1 rounded-md border border-neutral-300 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option>Bangalore</option>
              <option>Mumbai</option>
              <option>Delhi</option>
              <option>Pune</option>
              <option>Chennai</option>
            </select>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-4">
            {/* Notifications Bell */}
            <button
              className="relative p-2 hover:bg-neutral-100 rounded-lg transition-colors"
              aria-label="Notifications"
            >
              <Bell className="w-5 h-5 text-text" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>

            {/* Profile Menu (Desktop) */}
            {user ? (
              <div className="hidden md:flex items-center gap-3 relative">
                <div
                  className="flex items-center gap-2 cursor-pointer"
                  onClick={() => setProfileMenuOpen(!profileMenuOpen)}
                >
                  <img
                    src={user.profile_image || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop'}
                    alt={user.name}
                    className="w-8 h-8 rounded-full object-cover"
                  />
                  <span className="text-sm font-medium hidden lg:inline text-text">{user.name}</span>
                </div>

                {/* Profile Dropdown */}
                {profileMenuOpen && (
                  <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-lg shadow-modal border border-neutral-200 overflow-hidden">
                    <Link
                      to="/profile"
                      className="flex items-center gap-2 px-4 py-3 hover:bg-neutral-50 border-b border-neutral-100"
                    >
                      <User className="w-4 h-4" />
                      <span className="text-sm">My Profile</span>
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-2 px-4 py-3 hover:bg-neutral-50 text-red-600"
                    >
                      <LogOut className="w-4 h-4" />
                      <span className="text-sm">Logout</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link
                to="/login"
                className="hidden md:inline px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-primary-700 transition-colors"
              >
                Login
              </Link>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 hover:bg-neutral-100 rounded-lg"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden pb-4 border-t border-neutral-200">
            <div className="py-3">
              <label className="text-xs font-semibold text-text-light uppercase">City</label>
              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full mt-2 px-3 py-2 rounded-md border border-neutral-300 text-sm"
              >
                <option>Bangalore</option>
                <option>Mumbai</option>
                <option>Delhi</option>
                <option>Pune</option>
                <option>Chennai</option>
              </select>
            </div>

            {user ? (
              <div className="space-y-2">
                <Link to="/profile" className="block px-3 py-2 hover:bg-neutral-100 rounded-lg text-sm">
                  My Profile
                </Link>
                <button
                  onClick={handleLogout}
                  className="w-full text-left px-3 py-2 hover:bg-neutral-100 rounded-lg text-sm text-red-600"
                >
                  Logout
                </button>
              </div>
            ) : (
              <Link to="/login" className="block mt-3 px-4 py-2 bg-primary text-white rounded-lg text-center text-sm font-medium">
                Login
              </Link>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
