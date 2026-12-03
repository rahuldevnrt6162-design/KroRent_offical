import React from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { adminService } from '../../services/adminService';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Layers, CheckCircle2, XCircle } from 'lucide-react';

export const AdminListingsPage = () => {
  const queryClient = useQueryClient();

  const { data: listingsRes, isLoading } = useQuery({
    queryKey: ['admin-listings'],
    queryFn: () => adminService.getListings(),
  });

  const listings = listingsRes?.data || [];

  const handleUpdateStatus = async (id, status) => {
    try {
      await adminService.updateListingStatus(id, status);
      queryClient.invalidateQueries(['admin-listings']);
    } catch (err) {
      alert('Error updating listing status');
    }
  };

  return (
    <DashboardLayout role="ADMIN">
      <div className="space-y-6 max-w-7xl mx-auto">
        <div>
          <h1 className="text-2xl font-black text-blue-950">Marketplace Listings Moderation</h1>
          <p className="text-xs text-slate-400 mt-1">Review active, draft and flagged listings across categories.</p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-slate-500 text-xs uppercase font-bold border-b border-slate-100">
                <tr>
                  <th className="px-6 py-3.5">Listing Title</th>
                  <th className="px-6 py-3.5">Category</th>
                  <th className="px-6 py-3.5">Provider</th>
                  <th className="px-6 py-3.5">Price</th>
                  <th className="px-6 py-3.5">Status</th>
                  <th className="px-6 py-3.5 text-right">Moderation</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium">
                {listings.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/60 transition-colors">
                    <td className="px-6 py-4 font-bold text-slate-900 text-xs">
                      {item.title}
                    </td>
                    <td className="px-6 py-4 text-xs text-slate-600">
                      {item.category?.name}
                    </td>
                    <td className="px-6 py-4 text-xs text-slate-700">
                      {item.provider?.user?.profile?.firstName || 'Partner'} ({item.provider?.user?.phone})
                    </td>
                    <td className="px-6 py-4 font-black text-blue-950 text-xs">
                      ₹{Number(item.basePrice).toLocaleString()}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                        item.status === 'ACTIVE' ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'
                      }`}>
                        {item.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      {item.status === 'ACTIVE' ? (
                        <button
                          onClick={() => handleUpdateStatus(item.id, 'INACTIVE')}
                          className="px-3 py-1 bg-red-50 text-red-600 hover:bg-red-100 rounded-lg text-xs font-bold"
                        >
                          Deactivate
                        </button>
                      ) : (
                        <button
                          onClick={() => handleUpdateStatus(item.id, 'ACTIVE')}
                          className="px-3 py-1 bg-emerald-600 text-white hover:bg-emerald-700 rounded-lg text-xs font-bold"
                        >
                          Approve Active
                        </button>
                      )}
                    </td>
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

