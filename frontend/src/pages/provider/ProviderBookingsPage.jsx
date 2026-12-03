import React, { useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { bookingService } from '../../services/bookingService';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Calendar, Phone, CheckCircle2, XCircle, Clock } from 'lucide-react';

export const ProviderBookingsPage = () => {
  const queryClient = useQueryClient();
  const [statusFilter, setStatusFilter] = useState('ALL');

  const { data: requestsRes, isLoading, refetch } = useQuery({
    queryKey: ['provider-requests'],
    queryFn: () => bookingService.getProviderRequests(),
  });

  const bookings = requestsRes?.data || [];

  const filtered = bookings.filter((b) => {
    if (statusFilter === 'ALL') return true;
    return b.status === statusFilter;
  });

  const handleUpdateStatus = async (id, status, note) => {
    try {
      await bookingService.updateStatus(id, { status, note });
      refetch();
    } catch (err) {
      alert('Error updating status: ' + err.message);
    }
  };

  return (
    <DashboardLayout role="PROVIDER">
      <div className="space-y-6 max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black text-blue-950">Booking Requests & Orders</h1>
            <p className="text-xs text-slate-400 mt-1">Accept, manage and update customer reservations.</p>
          </div>

          <div className="flex flex-wrap gap-1 bg-white p-1 rounded-xl border border-slate-200">
            {['ALL', 'PENDING', 'ACCEPTED', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED'].map((st) => (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  statusFilter === st ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                {st.replace('_', ' ')}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
          {isLoading ? (
            <div className="p-12 text-center text-slate-400 text-sm">Loading requests...</div>
          ) : filtered.length === 0 ? (
            <div className="p-12 text-center text-slate-500 text-sm">No bookings in this status.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-slate-500 text-xs uppercase font-bold border-b border-slate-100">
                  <tr>
                    <th className="px-6 py-3.5">Booking #</th>
                    <th className="px-6 py-3.5">Item</th>
                    <th className="px-6 py-3.5">Customer & Phone</th>
                    <th className="px-6 py-3.5">Duration</th>
                    <th className="px-6 py-3.5">Payout</th>
                    <th className="px-6 py-3.5">Current Status</th>
                    <th className="px-6 py-3.5 text-right">Update Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-medium">
                  {filtered.map((b) => (
                    <tr key={b.id} className="hover:bg-slate-50/60 transition-colors">
                      <td className="px-6 py-4 font-bold text-blue-950 text-xs">
                        {b.bookingNumber}
                      </td>
                      <td className="px-6 py-4">
                        <span className="font-bold text-slate-900 text-xs block">{b.listing?.title}</span>
                        <span className="text-[11px] text-slate-400">{b.listing?.category?.name}</span>
                      </td>
                      <td className="px-6 py-4 text-xs text-slate-700">
                        <p className="font-bold">{b.customer?.profile?.firstName} {b.customer?.profile?.lastName}</p>
                        <p className="text-slate-400 flex items-center mt-0.5">
                          <Phone className="w-3 h-3 mr-1" /> {b.customer?.phone}
                        </p>
                      </td>
                      <td className="px-6 py-4 text-xs text-slate-600">
                        {new Date(b.startDate).toLocaleDateString()} to {new Date(b.endDate).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 font-black text-blue-950 text-xs">
                        ₹{Number(b.totalAmount).toLocaleString()}
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                          b.status === 'ACCEPTED' ? 'bg-emerald-50 text-emerald-700' :
                          b.status === 'IN_PROGRESS' ? 'bg-blue-50 text-blue-700' :
                          b.status === 'PENDING' ? 'bg-amber-50 text-amber-700' :
                          b.status === 'COMPLETED' ? 'bg-slate-100 text-slate-800' : 'bg-red-50 text-red-700'
                        }`}>
                          {b.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        {b.status === 'PENDING' && (
                          <div className="flex items-center justify-end space-x-2">
                            <button
                              onClick={() => handleUpdateStatus(b.id, 'ACCEPTED', 'Confirmed by provider')}
                              className="px-3 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold shadow-xs"
                            >
                              Accept
                            </button>
                            <button
                              onClick={() => handleUpdateStatus(b.id, 'REJECTED', 'Provider unavailable')}
                              className="px-3 py-1 bg-red-50 text-red-600 hover:bg-red-100 rounded-lg text-xs font-bold"
                            >
                              Decline
                            </button>
                          </div>
                        )}

                        {b.status === 'ACCEPTED' && (
                          <button
                            onClick={() => handleUpdateStatus(b.id, 'IN_PROGRESS', 'Item handed over / Service started')}
                            className="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-bold"
                          >
                            Mark In Service
                          </button>
                        )}

                        {b.status === 'IN_PROGRESS' && (
                          <button
                            onClick={() => handleUpdateStatus(b.id, 'COMPLETED', 'Item returned / Service delivered')}
                            className="px-3 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold"
                          >
                            Mark Completed
                          </button>
                        )}

                        {(b.status === 'COMPLETED' || b.status === 'CANCELLED' || b.status === 'REJECTED') && (
                          <span className="text-xs text-slate-400 font-semibold">No action</span>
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

