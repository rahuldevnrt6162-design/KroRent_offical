import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { paymentService } from '../../services/paymentService';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { CreditCard, CheckCircle2, ShieldCheck, Download } from 'lucide-react';

export const CustomerPaymentsPage = () => {
  const { data: paymentsRes, isLoading } = useQuery({
    queryKey: ['my-payments'],
    queryFn: () => paymentService.getHistory(),
  });

  const payments = paymentsRes?.data || [];

  return (
    <DashboardLayout role="CUSTOMER">
      <div className="space-y-6 max-w-7xl mx-auto">
        <div>
          <h1 className="text-2xl font-black text-blue-950">Payment Transactions & Invoices</h1>
          <p className="text-xs text-slate-400 mt-1">Review your verified escrow transactions and charges.</p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
          {isLoading ? (
            <div className="p-12 text-center text-slate-400 text-sm">Loading transactions...</div>
          ) : payments.length === 0 ? (
            <div className="p-12 text-center text-slate-500 text-sm">No transaction records found.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-slate-500 text-xs uppercase font-bold border-b border-slate-100">
                  <tr>
                    <th className="px-6 py-3.5">Transaction ID</th>
                    <th className="px-6 py-3.5">Item / Service</th>
                    <th className="px-6 py-3.5">Method</th>
                    <th className="px-6 py-3.5">Amount</th>
                    <th className="px-6 py-3.5">Status</th>
                    <th className="px-6 py-3.5">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-medium">
                  {payments.map((p) => (
                    <tr key={p.id} className="hover:bg-slate-50/60 transition-colors">
                      <td className="px-6 py-4 font-bold text-blue-950 text-xs">
                        {p.transactionId}
                      </td>
                      <td className="px-6 py-4 text-xs font-bold text-slate-800">
                        {p.booking?.listing?.title || 'Rental Service'}
                      </td>
                      <td className="px-6 py-4 text-xs text-slate-600">
                        {p.method?.replace('GATEWAY_', '')}
                      </td>
                      <td className="px-6 py-4 font-extrabold text-blue-950 text-xs">
                        ₹{Number(p.amount).toLocaleString()}
                      </td>
                      <td className="px-6 py-4">
                        <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700">
                          {p.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-xs text-slate-400">
                        {new Date(p.createdAt).toLocaleDateString()}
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

