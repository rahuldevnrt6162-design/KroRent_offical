import React from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { adminService } from '../../services/adminService';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { 
  Users, 
  ShieldCheck, 
  Layers, 
  Calendar, 
  Wallet, 
  AlertCircle, 
  CheckCircle2, 
  ArrowRight,
  Tag
} from 'lucide-react';

export const AdminDashboardPage = () => {
  const { data: statsRes, isLoading } = useQuery({
    queryKey: ['admin-stats'],
    queryFn: () => adminService.getDashboard(),
  });

  const stats = statsRes?.data || {};
  const recentBookings = stats.recentBookings || [];

  return (
    <DashboardLayout role="ADMIN">
      <div className="space-y-8 max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600">SuperAdmin Center</span>
            <h1 className="text-2xl sm:text-3xl font-black text-blue-950 mt-1">Platform Operations Overview</h1>
            <p className="text-slate-500 text-sm mt-1">Real-time marketplace activity, escrow gross volume and moderation.</p>
          </div>

          <div className="flex space-x-2">
            <Link
              to="/admin/kyc"
              className="px-4 py-2 bg-blue-50 text-blue-700 hover:bg-blue-100 font-bold text-xs rounded-xl transition-colors"
            >
              Review KYC ({stats.pendingKyc || 0})
            </Link>
          </div>
        </div>

        {/* Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Gross Volume</span>
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <Wallet className="w-5 h-5" />
              </div>
            </div>
            <div className="text-2xl font-black text-blue-950 mt-3">
              ₹{(stats.grossVolume || 0).toLocaleString()}
            </div>
            <p className="text-xs text-slate-400 mt-1">{stats.totalSuccessfulPayments || 0} completed escrows</p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Registered Users</span>
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                <Users className="w-5 h-5" />
              </div>
            </div>
            <div className="text-2xl font-black text-blue-950 mt-3">{stats.totalUsers || 0}</div>
            <Link to="/admin/users" className="text-xs font-bold text-blue-600 hover:underline mt-1 block">
              Manage Users →
            </Link>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Verified Providers</span>
              <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" />
              </div>
            </div>
            <div className="text-2xl font-black text-blue-950 mt-3">{stats.totalProviders || 0}</div>
            <p className="text-xs text-slate-400 mt-1">{stats.pendingKyc || 0} awaiting verification</p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Listings</span>
              <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
                <Layers className="w-5 h-5" />
              </div>
            </div>
            <div className="text-2xl font-black text-blue-950 mt-3">{stats.totalListings || 0}</div>
            <Link to="/admin/listings" className="text-xs font-bold text-blue-600 hover:underline mt-1 block">
              Moderate Listings →
            </Link>
          </div>
        </div>

        {/* Recent Platform Bookings */}
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-blue-950">Recent System Bookings</h3>
              <p className="text-xs text-slate-400 mt-0.5">Live transaction log across all rental categories</p>
            </div>
            <Link to="/admin/bookings" className="text-xs font-bold text-blue-600 hover:underline">
              View All
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-slate-500 text-xs uppercase font-bold border-b border-slate-100">
                <tr>
                  <th className="px-6 py-3.5">Ref #</th>
                  <th className="px-6 py-3.5">Item</th>
                  <th className="px-6 py-3.5">Customer</th>
                  <th className="px-6 py-3.5">Amount</th>
                  <th className="px-6 py-3.5">Status</th>
                  <th className="px-6 py-3.5">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium">
                {recentBookings.map((b) => (
                  <tr key={b.id} className="hover:bg-slate-50/60 transition-colors">
                    <td className="px-6 py-4 font-bold text-xs text-blue-950">{b.bookingNumber}</td>
                    <td className="px-6 py-4 text-xs font-bold text-slate-800">{b.listing?.title}</td>
                    <td className="px-6 py-4 text-xs text-slate-600">{b.customer?.phone}</td>
                    <td className="px-6 py-4 font-black text-xs text-blue-950">₹{Number(b.totalAmount).toLocaleString()}</td>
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

