import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { 
  LayoutDashboard, 
  Calendar, 
  Heart, 
  CreditCard, 
  Star, 
  User, 
  Settings, 
  LogOut, 
  PlusCircle, 
  ListFilter, 
  Clock, 
  Wallet, 
  Users, 
  ShieldCheck, 
  Layers, 
  Tag, 
  FileText, 
  Menu, 
  X,
  Bell
} from 'lucide-react';

export const DashboardLayout = ({ children, role = 'CUSTOMER' }) => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const customerNav = [
    { label: 'Overview', path: '/customer/dashboard', icon: LayoutDashboard },
    { label: 'Explore Services', path: '/customer/explore', icon: ListFilter },
    { label: 'My Bookings', path: '/customer/bookings', icon: Calendar },
    { label: 'Payments', path: '/customer/payments', icon: CreditCard },
    { label: 'Favourites', path: '/customer/favourites', icon: Heart },
    { label: 'My Profile', path: '/customer/profile', icon: User },
    { label: 'Settings', path: '/customer/settings', icon: Settings },
  ];

  const providerNav = [
    { label: 'Dashboard', path: '/provider/dashboard', icon: LayoutDashboard },
    { label: 'Add New Listing', path: '/provider/listings/create', icon: PlusCircle },
    { label: 'My Listings', path: '/provider/listings', icon: Layers },
    { label: 'Booking Requests', path: '/provider/bookings', icon: Calendar },
    { label: 'Availability', path: '/provider/availability', icon: Clock },
    { label: 'Earnings & Payouts', path: '/provider/payouts', icon: Wallet },
    { label: 'Business Profile & KYC', path: '/provider/profile', icon: ShieldCheck },
  ];

  const adminNav = [
    { label: 'Overview', path: '/admin/dashboard', icon: LayoutDashboard },
    { label: 'User Management', path: '/admin/users', icon: Users },
    { label: 'Provider KYC', path: '/admin/kyc', icon: ShieldCheck },
    { label: 'Listings Moderation', path: '/admin/listings', icon: Layers },
    { label: 'Category Settings', path: '/admin/categories', icon: ListFilter },
    { label: 'All Bookings', path: '/admin/bookings', icon: Calendar },
    { label: 'Coupons & Offers', path: '/admin/coupons', icon: Tag },
    { label: 'Support Tickets', path: '/admin/tickets', icon: FileText },
    { label: 'Settings', path: '/admin/settings', icon: Settings },
  ];

  const currentNav = role === 'ADMIN' ? adminNav : role === 'PROVIDER' ? providerNav : customerNav;

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:flex-col w-64 bg-white border-r border-slate-200/80 sticky top-0 h-screen z-40">
        {/* Brand */}
        <div className="p-6 border-b border-slate-100 flex items-center space-x-2.5">
          <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white font-extrabold text-lg shadow-md shadow-blue-500/20">
            K
          </div>
          <div>
            <Link to="/" className="text-xl font-black text-blue-950 tracking-tight block leading-tight">
              Kro<span className="text-blue-600">Rent</span>
            </Link>
            <span className="text-[10px] font-bold tracking-wider uppercase text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">
              {role} PANEL
            </span>
          </div>
        </div>

        {/* Navigation items */}
        <div className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
          {currentNav.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center space-x-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-sm shadow-blue-600/30'
                    : 'text-slate-600 hover:text-blue-600 hover:bg-blue-50/60'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>

        {/* User Card & Logout */}
        <div className="p-4 border-t border-slate-100 bg-slate-50/50">
          <div className="flex items-center space-x-3 mb-3">
            <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-700 font-bold flex items-center justify-center text-sm">
              {user?.profile?.firstName?.[0] || 'U'}
            </div>
            <div className="truncate flex-1">
              <p className="text-xs font-bold text-slate-800 truncate">
                {user?.profile?.firstName ? `${user.profile.firstName} ${user.profile.lastName}` : user?.phone}
              </p>
              <p className="text-[11px] text-slate-500 truncate">{user?.email || user?.phone}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center space-x-2 py-2 text-xs font-semibold text-red-600 hover:bg-red-50 rounded-lg transition-colors border border-transparent hover:border-red-200"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <header className="bg-white border-b border-slate-200/80 px-4 sm:px-8 py-4 flex items-center justify-between sticky top-0 z-30 shadow-xs">
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setMobileSidebarOpen(true)}
              className="lg:hidden p-2 text-slate-600 hover:text-slate-900 rounded-lg hover:bg-slate-100"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="text-xl font-extrabold text-blue-950 capitalize">
              {role.toLowerCase()} Dashboard
            </h1>
          </div>

          <div className="flex items-center space-x-4">
            <Link
              to="/"
              className="hidden sm:inline-flex text-xs font-semibold text-blue-600 bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-lg transition-colors"
            >
              ← Back to KroRent Home
            </Link>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 sm:p-8 overflow-y-auto">
          {children}
        </main>
      </div>

      {/* Mobile Sidebar Modal */}
      {mobileSidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs"
            onClick={() => setMobileSidebarOpen(false)}
          ></div>

          <div className="relative flex flex-col w-72 max-w-xs bg-white h-full shadow-2xl z-10">
            <div className="p-4 border-b border-slate-100 flex items-center justify-between">
              <span className="text-lg font-bold text-blue-950">Menu</span>
              <button
                onClick={() => setMobileSidebarOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 px-4 py-4 space-y-1.5 overflow-y-auto">
              {currentNav.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setMobileSidebarOpen(false)}
                    className={`flex items-center space-x-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                      isActive
                        ? 'bg-blue-600 text-white shadow-sm'
                        : 'text-slate-600 hover:text-blue-600 hover:bg-blue-50'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </div>

            <div className="p-4 border-t border-slate-100">
              <button
                onClick={handleLogout}
                className="w-full flex items-center justify-center space-x-2 py-2 text-sm font-semibold text-red-600 hover:bg-red-50 rounded-lg"
              >
                <LogOut className="w-4 h-4" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

