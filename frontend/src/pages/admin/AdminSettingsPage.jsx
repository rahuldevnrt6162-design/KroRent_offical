import React from 'react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Settings, ShieldCheck, Database, Server } from 'lucide-react';

export const AdminSettingsPage = () => {
  return (
    <DashboardLayout role="ADMIN">
      <div className="max-w-4xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-black text-blue-950">System Settings & Infrastructure</h1>
          <p className="text-xs text-slate-400 mt-1">Platform parameters, escrow configurations and server health.</p>
        </div>

        <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 space-y-6">
          <div className="flex items-center space-x-3 pb-4 border-b border-slate-100">
            <Server className="w-6 h-6 text-blue-600" />
            <div>
              <h3 className="font-bold text-slate-900 text-sm">PostgreSQL Database & Engine</h3>
              <p className="text-xs text-slate-400">Prisma ORM connected to PostgreSQL 18</p>
            </div>
            <span className="ml-auto px-2.5 py-1 bg-emerald-50 text-emerald-700 font-bold text-xs rounded-full">
              Healthy
            </span>
          </div>

          <div className="flex items-center space-x-3 pb-4 border-b border-slate-100">
            <ShieldCheck className="w-6 h-6 text-blue-600" />
            <div>
              <h3 className="font-bold text-slate-900 text-sm">Escrow Settlement Security</h3>
              <p className="text-xs text-slate-400">Automated signature checks & atomicity with database transactions</p>
            </div>
            <span className="ml-auto px-2.5 py-1 bg-emerald-50 text-emerald-700 font-bold text-xs rounded-full">
              Active
            </span>
          </div>

          <div className="flex items-center space-x-3">
            <Database className="w-6 h-6 text-blue-600" />
            <div>
              <h3 className="font-bold text-slate-900 text-sm">Marketplace Multi-Tenancy</h3>
              <p className="text-xs text-slate-400">Unified categories: Vehicles, Bikes, Equipment, Trades & Stays</p>
            </div>
            <span className="ml-auto px-2.5 py-1 bg-blue-50 text-blue-700 font-bold text-xs rounded-full">
              Enabled
            </span>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

