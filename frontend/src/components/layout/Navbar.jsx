import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { 
  Search, 
  Menu, 
  X, 
  User, 
  LogOut, 
  LayoutDashboard, 
  Heart, 
  Calendar, 
  ShieldCheck, 
  ChevronDown,
  Sparkles
} from 'lucide-react';

export const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const getDashboardLink = () => {
    if (user?.role === 'ADMIN') return '/admin/dashboard';
    if (user?.role === 'PROVIDER') return '/provider/dashboard';
    return '/customer/dashboard';
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Brand Logo */}
          <div className="flex items-center space-x-8">
            <Link to="/" className="flex items-center space-x-2.5 group">
              <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white font-black text-xl shadow-md shadow-blue-500/20 group-hover:scale-105 transition-transform">
                K
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-extrabold text-blue-950 tracking-tight leading-tight">
                  Kro<span className="text-blue-600">Rent</span>
                </span>
                <span className="text-[10px] text-slate-500 font-medium tracking-wider uppercase">
                  Rent · Hire · Earn
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center space-x-1 lg:space-x-4">
              <Link
                to="/services"
                className="px-3 py-2 text-sm font-semibold text-slate-700 hover:text-blue-600 rounded-lg hover:bg-blue-50/50 transition-colors"
              >
                All Services
              </Link>
              <Link
                to="/services/vehicle-rentals"
                className="px-3 py-2 text-sm font-semibold text-slate-700 hover:text-blue-600 rounded-lg hover:bg-blue-50/50 transition-colors"
              >
                Vehicles
              </Link>
              <Link
                to="/services/workers-and-pros"
                className="px-3 py-2 text-sm font-semibold text-slate-700 hover:text-blue-600 rounded-lg hover:bg-blue-50/50 transition-colors"
              >
                Daily Workers
              </Link>
              <Link
                to="/services/equipment-rentals"
                className="px-3 py-2 text-sm font-semibold text-slate-700 hover:text-blue-600 rounded-lg hover:bg-blue-50/50 transition-colors"
              >
                Equipment
              </Link>
              <Link
                to="/services/accommodation"
                className="px-3 py-2 text-sm font-semibold text-slate-700 hover:text-blue-600 rounded-lg hover:bg-blue-50/50 transition-colors"
              >
                Stays
              </Link>
              <Link
                to="/storyboard"
                className="px-3 py-1.5 text-xs font-black text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-full border border-blue-200 transition-colors flex items-center space-x-1"
              >
                <Sparkles className="w-3.5 h-3.5 text-blue-600 animate-pulse" />
                <span>23-Screen Storyboard</span>
              </Link>
            </nav>
          </div>

          {/* Right Action Buttons */}
          <div className="hidden md:flex items-center space-x-2.5">
            <Link
              to="/admin/login"
              className="px-3 py-2 text-xs font-bold text-slate-600 hover:text-blue-700 rounded-xl hover:bg-slate-100 transition-colors flex items-center space-x-1"
              title="Separate Admin Login"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-amber-500" />
              <span>Admin</span>
            </Link>
            {isAuthenticated ? (
              <div className="relative">
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center space-x-2.5 p-1.5 pl-3 pr-2.5 rounded-full border border-slate-200 hover:border-blue-300 hover:shadow-sm transition-all bg-white"
                >
                  <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 font-bold flex items-center justify-center text-sm">
                    {user?.profile?.firstName?.[0] || user?.phone?.slice(-2) || 'U'}
                  </div>
                  <div className="text-left text-xs font-semibold text-slate-800 hidden lg:block">
                    {user?.profile?.firstName || 'My Account'}
                  </div>
                  <ChevronDown className="w-4 h-4 text-slate-400" />
                </button>

                {userMenuOpen && (
                  <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-slate-100 py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                    <div className="px-4 py-2 border-b border-slate-100">
                      <p className="text-xs text-slate-500 font-medium">Signed in as</p>
                      <p className="text-sm font-bold text-slate-900 truncate">
                        {user?.email || user?.phone}
                      </p>
                      <span className="inline-block mt-1 px-2 py-0.5 text-[10px] font-bold rounded-full bg-blue-50 text-blue-700 uppercase tracking-wide">
                        {user?.role}
                      </span>
                    </div>

                    <Link
                      to={getDashboardLink()}
                      onClick={() => setUserMenuOpen(false)}
                      className="flex items-center px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-600"
                    >
                      <LayoutDashboard className="w-4 h-4 mr-2.5 text-slate-400" />
                      Dashboard
                    </Link>

                    {user?.role === 'CUSTOMER' && (
                      <>
                        <Link
                          to="/customer/bookings"
                          onClick={() => setUserMenuOpen(false)}
                          className="flex items-center px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-600"
                        >
                          <Calendar className="w-4 h-4 mr-2.5 text-slate-400" />
                          My Bookings
                        </Link>
                        <Link
                          to="/customer/favourites"
                          onClick={() => setUserMenuOpen(false)}
                          className="flex items-center px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-600"
                        >
                          <Heart className="w-4 h-4 mr-2.5 text-slate-400" />
                          Favourites
                        </Link>
                      </>
                    )}

                    <div className="border-t border-slate-100 my-1"></div>

                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center px-4 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50"
                    >
                      <LogOut className="w-4 h-4 mr-2.5 text-red-400" />
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <Link
                  to="/login"
                  className="px-4 py-2 text-sm font-semibold text-slate-700 hover:text-blue-600 transition-colors"
                >
                  Log In
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-sm hover:shadow transition-all"
                >
                  Register Free
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-600 hover:text-slate-900 focus:outline-none"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-slate-100 bg-white px-4 pt-2 pb-6 space-y-3">
          <nav className="flex flex-col space-y-1">
            <Link
              to="/storyboard"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 text-base font-bold text-blue-600 bg-blue-50/70 rounded-lg flex items-center space-x-2"
            >
              <Sparkles className="w-4 h-4 text-blue-600" />
              <span>Interactive Storyboard (23 Screens)</span>
            </Link>
            <Link
              to="/admin/login"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 text-base font-bold text-amber-600 bg-amber-50/70 rounded-lg flex items-center space-x-2"
            >
              <ShieldCheck className="w-4 h-4 text-amber-600" />
              <span>Admin Portal Login</span>
            </Link>
            <Link
              to="/services"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 text-base font-semibold text-slate-800 rounded-lg hover:bg-blue-50"
            >
              All Categories & Services
            </Link>
            <Link
              to="/services/vehicle-rentals"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 text-base font-semibold text-slate-800 rounded-lg hover:bg-blue-50"
            >
              Vehicle Rentals
            </Link>
            <Link
              to="/services/workers-and-pros"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 text-base font-semibold text-slate-800 rounded-lg hover:bg-blue-50"
            >
              Daily Workers & Pros
            </Link>
            <Link
              to="/about"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 text-base font-semibold text-slate-800 rounded-lg hover:bg-blue-50"
            >
              About KroRent
            </Link>
            <Link
              to="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 text-base font-semibold text-slate-800 rounded-lg hover:bg-blue-50"
            >
              Support & Contact
            </Link>
          </nav>

          <div className="border-t border-slate-100 pt-3">
            {isAuthenticated ? (
              <div className="space-y-2">
                <Link
                  to={getDashboardLink()}
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full flex items-center justify-center py-2.5 bg-blue-50 text-blue-700 font-bold rounded-xl"
                >
                  Go to {user?.role} Dashboard
                </Link>
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center justify-center py-2 text-red-600 font-semibold"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center py-2.5 border border-slate-200 text-slate-800 font-semibold rounded-xl"
                >
                  Log In
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center py-2.5 bg-blue-600 text-white font-semibold rounded-xl shadow-sm"
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

