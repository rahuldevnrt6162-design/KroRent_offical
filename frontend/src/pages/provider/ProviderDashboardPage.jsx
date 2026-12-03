import React from 'react';
import { Link } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { providerService } from '../../services/providerService';
import { bookingService } from '../../services/bookingService';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { 
  Wallet, 
  Layers, 
  Calendar, 
  Star, 
  PlusCircle, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  ShieldCheck, 
  ArrowRight,
  AlertCircle
} from 'lucide-react';

export const ProviderDashboardPage = () => {
  const queryClient = useQueryClient();

  const { data: dashboardRes, isLoading } = useQuery({
    queryKey: ['provider-dashboard'],
    queryFn: () => providerService.getDashboard(),
  });

  const { data: requestsRes, refetch: refetchRequests } = useQuery({
    queryKey: ['provider-requests'],
    queryFn: () => bookingService.getProviderRequests(),
  });

  const stats = dashboardRes?.data?.stats || {};
  const provider = dashboardRes?.data?.provider || {};
  const requests = requestsRes?.data || [];

  const handleUpdateStatus = async (bookingId, status) => {
    try {
      await bookingService.updateStatus(bookingId, {
        status,
        note: status === 'ACCEPTED' ? 'Booking accepted by partner' : 'Declined by partner',
      });
      refetchRequests();
      queryClient.invalidateQueries(['provider-dashboard']);
    } catch (err) {
      alert('Error updating booking status: ' + err.message);
    }
  };

  return (
    <DashboardLayout role="PROVIDER">
      <div className="space-y-8 max-w-7xl mx-auto">
        {/* KYC Status Alert Banner */}
        {provider.kycStatus === 'PENDING' && (
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <AlertCircle className="w-5 h-5 text-amber-600 shrink-0" />
              <div>
                <h4 className="text-sm font-bold text-amber-900">KYC Verification Under Review</h4>
                <p className="text-xs text-amber-700">
                  Your business identity documents are being reviewed by the KroRent admin team.
                </p>
              </div>
            </div>
            <Link
              to="/provider/profile"
              className="text-xs font-bold text-amber-900 underline hover:text-amber-800"
            >
              View Documents
            </Link>
          </div>
        )}

        {provider.kycStatus === 'APPROVED' && (
          <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
              <div>
                <h4 className="text-sm font-bold text-emerald-900">Verified KroRent Partner</h4>
                <p className="text-xs text-emerald-700">
                  Your identity and business are fully approved. Your listings receive priority search ranking.
                </p>
              </div>
            </div>
            <span className="px-3 py-1 bg-emerald-600 text-white rounded-full text-xs font-bold">
              Verified
            </span>
          </div>
        )}

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Earnings</span>
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <Wallet className="w-5 h-5" />
              </div>
            </div>
            <div className="text-2xl font-black text-blue-950 mt-3">
              ₹{(stats.totalEarnings || 0).toLocaleString()}
            </div>
            <Link to="/provider/payouts" className="text-xs font-bold text-blue-600 hover:underline mt-1 block">
              Request Payout →
            </Link>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Active Listings</span>
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                <Layers className="w-5 h-5" />
              </div>
            </div>
            <div className="text-2xl font-black text-blue-950 mt-3">{stats.totalListings || 0}</div>
            <Link to="/provider/listings" className="text-xs font-bold text-blue-600 hover:underline mt-1 block">
              Manage Listings →
            </Link>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Pending Requests</span>
              <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
                <Clock className="w-5 h-5" />
              </div>
            </div>
            <div className="text-2xl font-black text-blue-950 mt-3">{stats.pendingRequests || 0}</div>
            <p className="text-xs text-slate-400 mt-1">Require your confirmation</p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Partner Rating</span>
              <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
                <Star className="w-5 h-5" />
              </div>
            </div>
            <div className="text-2xl font-black text-blue-950 mt-3">
              {stats.ratingAverage || 5.0}{' '}
              <span className="text-xs font-semibold text-slate-400">({stats.ratingCount || 0} reviews)</span>
            </div>
            <p className="text-xs text-slate-400 mt-1">Verified customer feedback</p>
          </div>
        </div>

        {/* Quick Actions Bar */}
        <div className="flex flex-wrap gap-3">
          <Link
            to="/provider/listings/create"
            className="px-5 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-xl shadow-xs transition-colors flex items-center space-x-2"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Add New Listing</span>
          </Link>

          <Link
            to="/provider/availability"
            className="px-5 py-3 bg-white border border-slate-200 hover:border-slate-300 text-slate-800 font-bold text-sm rounded-xl transition-colors"
          >
            Manage Availability
          </Link>

          <Link
            to="/provider/payouts"
            className="px-5 py-3 bg-white border border-slate-200 hover:border-slate-300 text-slate-800 font-bold text-sm rounded-xl transition-colors"
          >
            Earnings & Payouts
          </Link>
        </div>

        {/* Incoming Booking Requests */}
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-blue-950">Incoming Booking Requests</h3>
              <p className="text-xs text-slate-400 mt-0.5">Accept or decline requests from verified customers</p>
            </div>
            <Link to="/provider/bookings" className="text-xs font-bold text-blue-600 hover:underline">
              View All Bookings
            </Link>
          </div>

          {requests.length === 0 ? (
            <div className="p-12 text-center text-slate-400 text-sm">
              No new booking requests right now. Ensure your listings are active!
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-slate-500 text-xs uppercase font-bold border-b border-slate-100">
                  <tr>
                    <th className="px-6 py-3.5">Ref #</th>
                    <th className="px-6 py-3.5">Listing</th>
                    <th className="px-6 py-3.5">Customer</th>
                    <th className="px-6 py-3.5">Schedule</th>
                    <th className="px-6 py-3.5">Payout</th>
                    <th className="px-6 py-3.5">Status</th>
                    <th className="px-6 py-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-medium">
                  {requests.map((r) => (
                    <tr key={r.id} className="hover:bg-slate-50/60 transition-colors">
                      <td className="px-6 py-4 font-bold text-blue-950 text-xs">
                        {r.bookingNumber}
                      </td>
                      <td className="px-6 py-4 text-xs font-bold text-slate-800">
                        {r.listing?.title}
                      </td>
                      <td className="px-6 py-4 text-xs text-slate-600">
                        {r.customer?.profile?.firstName || 'Customer'} ({r.customer?.phone})
                      </td>
                      <td className="px-6 py-4 text-xs text-slate-600">
                        {new Date(r.startDate).toLocaleDateString()} to {new Date(r.endDate).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 font-black text-blue-950 text-xs">
                        ₹{Number(r.totalAmount).toLocaleString()}
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                          r.status === 'ACCEPTED' ? 'bg-emerald-50 text-emerald-700' :
                          r.status === 'PENDING' ? 'bg-amber-50 text-amber-700' : 'bg-slate-100 text-slate-700'
                        }`}>
                          {r.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        {r.status === 'PENDING' ? (
                          <div className="flex items-center justify-end space-x-2">
                            <button
                              onClick={() => handleUpdateStatus(r.id, 'ACCEPTED')}
                              className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold shadow-xs transition-colors"
                            >
                              Accept
                            </button>
                            <button
                              onClick={() => handleUpdateStatus(r.id, 'REJECTED')}
                              className="px-3 py-1.5 bg-red-50 text-red-600 hover:bg-red-100 rounded-lg text-xs font-bold transition-colors"
                            >
                              Decline
                            </button>
                          </div>
                        ) : (
                          <span className="text-xs text-slate-400 font-medium">Processed</span>
                        )}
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

