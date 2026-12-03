import React, { useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { providerService } from '../../services/providerService';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Wallet, ArrowDownRight, CheckCircle2, AlertCircle } from 'lucide-react';

export const ProviderPayoutsPage = () => {
  const queryClient = useQueryClient();
  const [showPayoutModal, setShowPayoutModal] = useState(false);
  const [amount, setAmount] = useState('');
  const [bankAccountNumber, setBankAccountNumber] = useState('');
  const [ifscCode, setIfscCode] = useState('');
  const [upiId, setUpiId] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Fetch Dashboard for totalEarnings
  const { data: dashboardRes } = useQuery({
    queryKey: ['provider-dashboard'],
    queryFn: () => providerService.getDashboard(),
  });

  // Fetch payouts list
  const { data: payoutsRes, refetch: refetchPayouts } = useQuery({
    queryKey: ['provider-payouts'],
    queryFn: () => providerService.getPayouts(),
  });

  const totalEarnings = dashboardRes?.data?.stats?.totalEarnings || 0;
  const payouts = payoutsRes?.data || [];

  const handleRequestPayout = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg('');
    try {
      await providerService.requestPayout({
        amount,
        bankAccountNumber: bankAccountNumber || undefined,
        ifscCode: ifscCode || undefined,
        upiId: upiId || undefined,
      });
      setShowPayoutModal(false);
      setAmount('');
      refetchPayouts();
      queryClient.invalidateQueries(['provider-dashboard']);
    } catch (err) {
      setErrorMsg(err.message || 'Error processing payout request.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <DashboardLayout role="PROVIDER">
      <div className="space-y-6 max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black text-blue-950">Earnings & Payouts</h1>
            <p className="text-xs text-slate-400 mt-1">Direct bank deposits and UPI settlements.</p>
          </div>

          <button
            onClick={() => setShowPayoutModal(true)}
            className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-xs transition-colors flex items-center space-x-1.5 shrink-0"
          >
            <ArrowDownRight className="w-4 h-4" />
            <span>Request Payout</span>
          </button>
        </div>

        {/* Balance Card */}
        <div className="bg-gradient-to-r from-blue-900 to-blue-950 p-6 sm:p-8 rounded-3xl text-white flex items-center justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-blue-300">Available Balance</span>
            <div className="text-3xl sm:text-4xl font-black mt-1">₹{totalEarnings.toLocaleString()}</div>
            <p className="text-xs text-blue-200 mt-1">Cleared funds ready for settlement</p>
          </div>
          <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center backdrop-blur-md">
            <Wallet className="w-8 h-8 text-blue-300" />
          </div>
        </div>

        {/* Modal */}
        {showPayoutModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs">
            <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl border border-slate-200">
              <h3 className="text-xl font-bold text-blue-950 mb-1">Request Withdrawal</h3>
              <p className="text-xs text-slate-500 mb-4">Minimum payout amount is ₹500.</p>

              {errorMsg && (
                <div className="mb-4 p-3 rounded-xl bg-red-50 text-red-600 text-xs font-semibold">
                  {errorMsg}
                </div>
              )}

              <form onSubmit={handleRequestPayout} className="space-y-4">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Payout Amount (₹)</label>
                  <input
                    type="number"
                    required
                    min="500"
                    max={totalEarnings}
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="e.g. 5000"
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">UPI ID (Fastest)</label>
                  <input
                    type="text"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    placeholder="partner@okhdfcbank"
                    className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium"
                  />
                </div>

                <div className="text-center text-xs text-slate-400 font-bold uppercase tracking-wider py-1">
                  Or Bank Account
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Account Number</label>
                  <input
                    type="text"
                    value={bankAccountNumber}
                    onChange={(e) => setBankAccountNumber(e.target.value)}
                    placeholder="918237461928"
                    className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">IFSC Code</label>
                  <input
                    type="text"
                    value={ifscCode}
                    onChange={(e) => setIfscCode(e.target.value)}
                    placeholder="HDFC0001234"
                    className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs uppercase font-medium"
                  />
                </div>

                <div className="flex space-x-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowPayoutModal(false)}
                    className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-1 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl"
                  >
                    {isSubmitting ? 'Submitting...' : 'Submit Request'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* History Table */}
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
          <div className="p-6 border-b border-slate-100">
            <h3 className="text-base font-bold text-blue-950">Payout Settlement History</h3>
          </div>

          {payouts.length === 0 ? (
            <div className="p-12 text-center text-slate-400 text-sm">No payout history yet.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-slate-500 text-xs uppercase font-bold border-b border-slate-100">
                  <tr>
                    <th className="px-6 py-3.5">Ref #</th>
                    <th className="px-6 py-3.5">Amount</th>
                    <th className="px-6 py-3.5">Destination</th>
                    <th className="px-6 py-3.5">Status</th>
                    <th className="px-6 py-3.5">Date Requested</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-medium">
                  {payouts.map((p) => (
                    <tr key={p.id}>
                      <td className="px-6 py-4 font-bold text-xs text-blue-950">{p.payoutNumber}</td>
                      <td className="px-6 py-4 font-black text-xs text-slate-900">₹{Number(p.amount).toLocaleString()}</td>
                      <td className="px-6 py-4 text-xs text-slate-600">{p.upiId || p.bankAccountNumber || 'Direct Deposit'}</td>
                      <td className="px-6 py-4">
                        <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-700">
                          {p.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-xs text-slate-400">{new Date(p.createdAt).toLocaleDateString()}</td>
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

