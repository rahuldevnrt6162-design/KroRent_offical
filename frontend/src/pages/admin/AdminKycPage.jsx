import React from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { adminService } from '../../services/adminService';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { ShieldCheck, CheckCircle2, XCircle, FileText } from 'lucide-react';

export const AdminKycPage = () => {
  const queryClient = useQueryClient();

  const { data: providersRes, isLoading } = useQuery({
    queryKey: ['admin-providers'],
    queryFn: () => adminService.getProviders(),
  });

  const providers = providersRes?.data || [];

  const handleUpdateKyc = async (id, status, rejectionReason) => {
    try {
      await adminService.updateKycStatus(id, { status, rejectionReason });
      queryClient.invalidateQueries(['admin-providers']);
      queryClient.invalidateQueries(['admin-stats']);
    } catch (err) {
      alert('Error updating KYC: ' + err.message);
    }
  };

  return (
    <DashboardLayout role="ADMIN">
      <div className="space-y-6 max-w-7xl mx-auto">
        <div>
          <h1 className="text-2xl font-black text-blue-950">Provider KYC Verification</h1>
          <p className="text-xs text-slate-400 mt-1">Review government IDs, licenses, and approve partner status.</p>
        </div>

        <div className="grid grid-cols-1 gap-6">
          {providers.map((p) => (
            <div key={p.id} className="bg-white p-6 rounded-2xl border border-slate-200 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
                <div>
                  <h3 className="font-bold text-slate-900 text-base">{p.businessName || 'Provider'}</h3>
                  <p className="text-xs text-slate-500">
                    Owner: {p.user?.profile?.firstName} {p.user?.profile?.lastName} ({p.user?.phone})
                  </p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                  p.kycStatus === 'APPROVED' ? 'bg-emerald-50 text-emerald-700' :
                  p.kycStatus === 'PENDING' ? 'bg-amber-50 text-amber-700' : 'bg-slate-100 text-slate-700'
                }`}>
                  Status: {p.kycStatus}
                </span>
              </div>

              {/* Documents */}
              <div>
                <h4 className="text-xs font-bold text-slate-700 mb-2">Submitted Verification Documents</h4>
                {p.kycDocuments && p.kycDocuments.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {p.kycDocuments.map((doc) => (
                      <div key={doc.id} className="p-3 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between">
                        <div>
                          <span className="text-[11px] font-bold text-blue-600 block">{doc.documentType}</span>
                          <span className="text-xs font-medium text-slate-800">No: {doc.documentNumber}</span>
                        </div>
                        <a
                          href={doc.fileUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="px-3 py-1 bg-white border border-slate-200 text-slate-700 hover:text-blue-600 text-xs font-bold rounded-lg shadow-2xs"
                        >
                          View Document
                        </a>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-slate-400">No documents submitted yet.</p>
                )}
              </div>

              {/* Actions */}
              <div className="pt-2 flex items-center justify-end space-x-2">
                <button
                  onClick={() => handleUpdateKyc(p.id, 'APPROVED')}
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-xs transition-colors"
                >
                  Approve KYC
                </button>
                <button
                  onClick={() => {
                    const reason = prompt('Enter rejection reason:');
                    if (reason) handleUpdateKyc(p.id, 'REJECTED', reason);
                  }}
                  className="px-4 py-2 bg-red-50 hover:bg-red-100 text-red-600 rounded-xl text-xs font-bold transition-colors"
                >
                  Reject
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};

