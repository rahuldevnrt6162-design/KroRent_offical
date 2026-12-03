import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { providerService } from '../../services/providerService';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { ShieldCheck, Upload, CheckCircle2, AlertCircle } from 'lucide-react';

export const ProviderProfilePage = () => {
  const { data: dashboardRes, refetch } = useQuery({
    queryKey: ['provider-dashboard'],
    queryFn: () => providerService.getDashboard(),
  });

  const provider = dashboardRes?.data?.provider || {};
  const [docType, setDocType] = useState('AADHAAR');
  const [docNumber, setDocNumber] = useState('');
  const [fileUrl, setFileUrl] = useState('');
  const [submittingKyc, setSubmittingKyc] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  const handleKycSubmit = async (e) => {
    e.preventDefault();
    setSubmittingKyc(true);
    try {
      await providerService.submitKyc({
        documentType: docType,
        documentNumber: docNumber,
        fileUrl: fileUrl || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=500',
      });
      setSuccessMsg('KYC documents submitted for admin verification.');
      refetch();
    } catch (err) {
      alert('Error submitting KYC: ' + err.message);
    } finally {
      setSubmittingKyc(false);
    }
  };

  return (
    <DashboardLayout role="PROVIDER">
      <div className="max-w-4xl mx-auto space-y-8">
        <div>
          <h1 className="text-2xl font-black text-blue-950">Partner Profile & KYC Verification</h1>
          <p className="text-xs text-slate-400 mt-1">Verify business legitimacy to build customer trust and receive bookings.</p>
        </div>

        {/* Business Overview Card */}
        <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-blue-950">Business Credentials</h3>
            <span className={`px-3 py-1 rounded-full text-xs font-extrabold ${
              provider.kycStatus === 'APPROVED' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
            }`}>
              KYC Status: {provider.kycStatus || 'NOT_SUBMITTED'}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-semibold">
            <div className="bg-slate-50 p-4 rounded-xl">
              <span className="text-slate-400 block mb-0.5">Business Name</span>
              <span className="text-sm font-bold text-slate-800">{provider.businessName || 'Partner'}</span>
            </div>
            <div className="bg-slate-50 p-4 rounded-xl">
              <span className="text-slate-400 block mb-0.5">Experience</span>
              <span className="text-sm font-bold text-slate-800">{provider.yearsExperience || 0} Years In Business</span>
            </div>
          </div>
        </div>

        {/* Upload KYC Document */}
        <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200">
          <h3 className="text-lg font-bold text-blue-950 mb-2">Submit Verification Document</h3>
          <p className="text-xs text-slate-500 mb-6">
            Upload clear photo of your Aadhaar Card, PAN Card, Driving License, or Business Registration.
          </p>

          {successMsg && (
            <div className="mb-4 p-3 rounded-xl bg-emerald-50 text-emerald-700 text-xs font-bold flex items-center">
              <CheckCircle2 className="w-4 h-4 mr-2" /> {successMsg}
            </div>
          )}

          <form onSubmit={handleKycSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Document Type *</label>
                <select
                  value={docType}
                  onChange={(e) => setDocType(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800"
                >
                  <option value="AADHAAR">Aadhaar Card</option>
                  <option value="PAN">PAN Card</option>
                  <option value="DRIVING_LICENSE">Driving License (LMV/HMV)</option>
                  <option value="BUSINESS_REG">GST / Business Registration</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Document Identifier Number *</label>
                <input
                  type="text"
                  required
                  value={docNumber}
                  onChange={(e) => setDocNumber(e.target.value)}
                  placeholder="e.g. 5829-1029-4820"
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">Document Image URL / Scan *</label>
              <input
                type="url"
                required
                value={fileUrl}
                onChange={(e) => setFileUrl(e.target.value)}
                placeholder="https://example.com/doc-scan.jpg"
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium"
              />
            </div>

            <button
              type="submit"
              disabled={submittingKyc}
              className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-xs"
            >
              {submittingKyc ? 'Submitting...' : 'Submit for Verification'}
            </button>
          </form>
        </div>
      </div>
    </DashboardLayout>
  );
};

