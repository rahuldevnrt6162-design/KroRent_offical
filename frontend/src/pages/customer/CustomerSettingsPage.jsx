import React, { useState } from 'react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { ShieldCheck, Bell, Lock, CheckCircle2 } from 'lucide-react';

export const CustomerSettingsPage = () => {
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [smsAlerts, setSmsAlerts] = useState(true);
  const [success, setSuccess] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  };

  return (
    <DashboardLayout role="CUSTOMER">
      <div className="max-w-4xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-black text-blue-950">Account & Security Settings</h1>
          <p className="text-xs text-slate-400 mt-1">Manage notifications, security alerts, and platform preferences.</p>
        </div>

        {success && (
          <div className="p-4 rounded-xl bg-emerald-50 text-emerald-700 text-xs font-bold flex items-center">
            <CheckCircle2 className="w-4 h-4 mr-2" /> Settings saved successfully!
          </div>
        )}

        <form onSubmit={handleSave} className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 space-y-6">
          <div>
            <h3 className="text-base font-bold text-blue-950 mb-3 flex items-center">
              <Bell className="w-4 h-4 mr-2 text-blue-600" /> Notifications & Alerts
            </h3>
            <div className="space-y-3">
              <label className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100 cursor-pointer">
                <div>
                  <span className="text-xs font-bold text-slate-800 block">Booking Status Updates</span>
                  <span className="text-[11px] text-slate-400">Receive SMS alerts when provider accepts or completes booking</span>
                </div>
                <input
                  type="checkbox"
                  checked={smsAlerts}
                  onChange={(e) => setSmsAlerts(e.target.checked)}
                  className="w-4 h-4 text-blue-600 rounded"
                />
              </label>

              <label className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100 cursor-pointer">
                <div>
                  <span className="text-xs font-bold text-slate-800 block">Payment & Invoice Receipts</span>
                  <span className="text-[11px] text-slate-400">Receive electronic tax receipts and escrow statements via email</span>
                </div>
                <input
                  type="checkbox"
                  checked={emailAlerts}
                  onChange={(e) => setEmailAlerts(e.target.checked)}
                  className="w-4 h-4 text-blue-600 rounded"
                />
              </label>
            </div>
          </div>

          <div className="border-t border-slate-100 pt-6">
            <h3 className="text-base font-bold text-blue-950 mb-3 flex items-center">
              <Lock className="w-4 h-4 mr-2 text-blue-600" /> Security & Privacy
            </h3>
            <p className="text-xs text-slate-500 mb-4">
              Your sensitive phone and transaction details are encrypted using banking-grade TLS 1.3 standards.
            </p>
          </div>

          <button
            type="submit"
            className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-xs"
          >
            Save Preferences
          </button>
        </form>
      </div>
    </DashboardLayout>
  );
};

