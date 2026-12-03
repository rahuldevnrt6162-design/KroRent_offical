import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { adminService } from '../../services/adminService';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Calendar } from 'lucide-react';

export const AdminBookingsPage = () => {
  const { data: bookingsRes, isLoading } = useQuery({
    queryKey: ['admin-bookings'],
    queryFn: () => adminService.getBookings(),
  });

  const bookings = bookingsRes?.data || [];

  return (
    <DashboardLayout role="ADMIN">
      <div className="space-y-6 max-w-7xl mx-auto">
        <div>
          <h1 className="text-2xl font-black text-blue-950">Platform Bookings Master Log</h1>
          <p className="text-xs text-slate-400 mt-1">Audit all active and historical rentals and orders.</p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-slate-500 text-xs uppercase font-bold border-b border-slate-100">
                <tr>
                  <th className="px-6 py-3.5">Booking #</th>
                  <th className="px-6 py-3.5">Item</th>
                  <th className="px-6 py-3.5">Customer</th>
                  <th className="px-6 py-3.5">Escrow Total</th>
                  <th className="px-6 py-3.5">Status</th>
                  <th className="px-6 py-3.5">Created</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium">
                {bookings.map((b) => (
                  <tr key={b.id} className="hover:bg-slate-50/60 transition-colors">
                    <td className="px-6 py-4 font-bold text-xs text-blue-950">{b.bookingNumber}</td>
                    <td className="px-6 py-4 text-xs font-bold text-slate-800">{b.listing?.title}</td>
                    <td className="px-6 py-4 text-xs text-slate-600">{b.customer?.phone}</td>
                    <td className="px-6 py-4 font-black text-blue-950 text-xs">₹{Number(b.totalAmount).toLocaleString()}</td>
                    <td className="px-6 py-4">
                      <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-700">
                        {b.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-xs text-slate-400">{new Date(b.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

