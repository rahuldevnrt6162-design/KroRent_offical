import React from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { bookingService } from '../../services/bookingService';
import { useAuth } from '../../context/AuthContext';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { 
  Calendar, 
  CreditCard, 
  Heart, 
  Clock, 
  ArrowRight, 
  MapPin, 
  CheckCircle2, 
  AlertCircle,
  TrendingUp,
  Search
} from 'lucide-react';

export const CustomerDashboardPage = () => {
  const { user } = useAuth();

  const { data: bookingsRes, isLoading } = useQuery({
    queryKey: ['my-bookings'],
    queryFn: () => bookingService.getMyBookings(),
  });

  const bookings = bookingsRes?.data || [];
  const activeBookings = bookings.filter((b) => b.status === 'ACCEPTED' || b.status === 'IN_PROGRESS');
  const pendingBookings = bookings.filter((b) => b.status === 'PENDING');
  const completedBookings = bookings.filter((b) => b.status === 'COMPLETED');
  const totalSpent = bookings
    .filter((b) => b.payment?.status === 'COMPLETED')
    .reduce((sum, b) => sum + Number(b.totalAmount), 0);

  const getStatusBadge = (status) => {
    switch (status) {
      case 'ACCEPTED':
        return <span className="px-2.5 py-1 bg-emerald-50 text-emerald-700 rounded-full text-xs font-bold">Confirmed</span>;
      case 'IN_PROGRESS':
        return <span className="px-2.5 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-bold">In Progress</span>;
      case 'PENDING':
        return <span className="px-2.5 py-1 bg-amber-50 text-amber-700 rounded-full text-xs font-bold">Pending Confirmation</span>;
      case 'COMPLETED':
        return <span className="px-2.5 py-1 bg-slate-100 text-slate-700 rounded-full text-xs font-bold">Completed</span>;
      case 'CANCELLED':
        return <span className="px-2.5 py-1 bg-red-50 text-red-700 rounded-full text-xs font-bold">Cancelled</span>;
      default:
        return <span className="px-2.5 py-1 bg-slate-100 text-slate-700 rounded-full text-xs font-bold">{status}</span>;
    }
  };

  return (
    <DashboardLayout role="CUSTOMER">
      <div className="space-y-8 max-w-7xl mx-auto">
        {/* Welcome Banner */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-3xl p-6 sm:p-8 text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-md shadow-blue-500/10">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-blue-200">Customer Center</span>
            <h2 className="text-2xl sm:text-3xl font-black mt-1">
              Welcome back, {user?.profile?.firstName || 'Valued Customer'}!
            </h2>
            <p className="text-blue-100 text-sm mt-1 max-w-xl">
              Track your active rentals, view booking histories, or discover verified services in your city.
            </p>
          </div>
          <Link
            to="/customer/explore"
            className="px-6 py-3 bg-white text-blue-900 hover:bg-blue-50 font-bold text-sm rounded-xl transition-all shadow-sm shrink-0 flex items-center space-x-2"
          >
            <Search className="w-4 h-4 text-blue-600" />
            <span>Book New Service</span>
          </Link>
        </div>

        {/* Overview Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Active Rentals</span>
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                <Clock className="w-5 h-5" />
              </div>
            </div>
            <div className="text-2xl font-black text-blue-950 mt-3">{activeBookings.length}</div>
            <p className="text-xs text-slate-500 mt-1">Ongoing or upcoming rentals</p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Pending Requests</span>
              <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
                <AlertCircle className="w-5 h-5" />
              </div>
            </div>
            <div className="text-2xl font-black text-blue-950 mt-3">{pendingBookings.length}</div>
            <p className="text-xs text-slate-500 mt-1">Awaiting provider acceptance</p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Bookings</span>
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <Calendar className="w-5 h-5" />
              </div>
            </div>
            <div className="text-2xl font-black text-blue-950 mt-3">{bookings.length}</div>
            <p className="text-xs text-slate-500 mt-1">Lifetime rentals & services</p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Spent</span>
              <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
                <CreditCard className="w-5 h-5" />
              </div>
            </div>
            <div className="text-2xl font-black text-blue-950 mt-3">₹{totalSpent.toLocaleString()}</div>
            <p className="text-xs text-slate-500 mt-1">Safely processed through escrow</p>
          </div>
        </div>

        {/* Recent Bookings Section */}
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-blue-950">Recent Bookings & Rentals</h3>
              <p className="text-xs text-slate-400 mt-0.5">Track current service milestones and view details</p>
            </div>
            <Link
              to="/customer/bookings"
              className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5 ml-1" />
            </Link>
          </div>

          {isLoading ? (
            <div className="p-12 text-center text-slate-400 text-sm">Loading your bookings...</div>
          ) : bookings.length === 0 ? (
            <div className="p-12 text-center">
              <p className="text-slate-500 text-sm">You haven't made any bookings yet.</p>
              <Link
                to="/services"
                className="mt-4 inline-block px-5 py-2.5 bg-blue-600 text-white font-bold text-xs rounded-xl"
              >
                Browse Services & Rentals
              </Link>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-slate-500 text-xs uppercase font-bold border-b border-slate-100">
                  <tr>
                    <th className="px-6 py-3.5">Booking #</th>
                    <th className="px-6 py-3.5">Item / Service</th>
                    <th className="px-6 py-3.5">Dates</th>
                    <th className="px-6 py-3.5">Total Amount</th>
                    <th className="px-6 py-3.5">Status</th>
                    <th className="px-6 py-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-medium">
                  {bookings.slice(0, 5).map((b) => (
                    <tr key={b.id} className="hover:bg-slate-50/60 transition-colors">
                      <td className="px-6 py-4 font-bold text-blue-950 text-xs">
                        {b.bookingNumber}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-3">
                          <img
                            src={b.listing?.images?.[0]?.url || 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=200'}
                            alt=""
                            className="w-10 h-10 rounded-lg object-cover bg-slate-100"
                          />
                          <div>
                            <p className="font-bold text-slate-900 text-xs line-clamp-1">{b.listing?.title}</p>
                            <span className="text-[11px] text-slate-400">{b.listing?.category?.name}</span>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-xs text-slate-600">
                        {new Date(b.startDate).toLocaleDateString()} – {new Date(b.endDate).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 font-bold text-slate-900 text-xs">
                        ₹{Number(b.totalAmount).toLocaleString()}
                      </td>
                      <td className="px-6 py-4">
                        {getStatusBadge(b.status)}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <Link
                          to={`/customer/track/${b.id}`}
                          className="px-3 py-1.5 bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white rounded-lg text-xs font-bold transition-colors inline-block"
                        >
                          Track Status
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
};

