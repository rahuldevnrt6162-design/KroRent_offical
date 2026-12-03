import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { bookingService } from '../../services/bookingService';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Calendar, MapPin, Clock, ArrowRight, Star } from 'lucide-react';

export const CustomerBookingsPage = () => {
  const [filter, setFilter] = useState('ALL');

  const { data: bookingsRes, isLoading } = useQuery({
    queryKey: ['my-bookings'],
    queryFn: () => bookingService.getMyBookings(),
  });

  const bookings = bookingsRes?.data || [];

  const filtered = bookings.filter((b) => {
    if (filter === 'ALL') return true;
    return b.status === filter;
  });

  return (
    <DashboardLayout role="CUSTOMER">
      <div className="space-y-6 max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black text-blue-950">My Bookings & Rentals</h1>
            <p className="text-xs text-slate-400 mt-1">Manage, track, or cancel your reservations.</p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-1.5 bg-white p-1 rounded-xl border border-slate-200">
            {['ALL', 'PENDING', 'ACCEPTED', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED'].map((st) => (
              <button
                key={st}
                onClick={() => setFilter(st)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  filter === st ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                {st.replace('_', ' ')}
              </button>
            ))}
          </div>
        </div>

        {isLoading ? (
          <div className="bg-white p-12 text-center text-slate-400 text-sm rounded-2xl border border-slate-200">
            Loading your bookings...
          </div>
        ) : filtered.length === 0 ? (
          <div className="bg-white p-12 text-center rounded-2xl border border-slate-200 max-w-md mx-auto my-12">
            <h3 className="text-lg font-bold text-blue-950">No Bookings Found</h3>
            <p className="text-xs text-slate-500 mt-1">You have no bookings matching the selected status.</p>
            <Link
              to="/services"
              className="mt-4 inline-block px-5 py-2.5 bg-blue-600 text-white font-bold text-xs rounded-xl"
            >
              Browse Services
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {filtered.map((b) => (
              <div
                key={b.id}
                className="bg-white p-5 rounded-2xl border border-slate-200 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 hover:border-blue-300 transition-all"
              >
                <div className="flex items-center space-x-4">
                  <img
                    src={b.listing?.images?.[0]?.url || 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=200'}
                    alt=""
                    className="w-20 h-20 rounded-xl object-cover bg-slate-100 shrink-0"
                  />
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="text-[11px] font-bold text-blue-600 uppercase tracking-wider">
                        #{b.bookingNumber}
                      </span>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-700">
                        {b.status}
                      </span>
                    </div>
                    <h3 className="font-bold text-slate-900 text-base mt-1">{b.listing?.title}</h3>
                    <p className="text-xs text-slate-500 mt-1 flex items-center">
                      <Calendar className="w-3.5 h-3.5 mr-1 text-slate-400" />
                      {new Date(b.startDate).toLocaleDateString()} to {new Date(b.endDate).toLocaleDateString()}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between w-full md:w-auto md:space-x-6 pt-4 md:pt-0 border-t md:border-t-0 border-slate-100">
                  <div className="text-left md:text-right">
                    <span className="text-[11px] text-slate-400 block">Total Price</span>
                    <span className="text-base font-black text-blue-950">₹{Number(b.totalAmount).toLocaleString()}</span>
                  </div>

                  <Link
                    to={`/customer/track/${b.id}`}
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-xs transition-colors flex items-center space-x-1"
                  >
                    <span>Track Status</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

