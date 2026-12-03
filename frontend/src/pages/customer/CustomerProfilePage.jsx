import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useAuth } from '../../context/AuthContext';
import apiClient from '../../services/api';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { User, MapPin, Plus, Trash2, CheckCircle2 } from 'lucide-react';

export const CustomerProfilePage = () => {
  const { user, updateUser } = useAuth();
  const queryClient = useQueryClient();

  const [firstName, setFirstName] = useState(user?.profile?.firstName || '');
  const [lastName, setLastName] = useState(user?.profile?.lastName || '');
  const [city, setCity] = useState(user?.profile?.city || '');
  const [bio, setBio] = useState(user?.profile?.bio || '');
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Address form states
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [street, setStreet] = useState('');
  const [addrCity, setAddrCity] = useState('');
  const [addrState, setAddrState] = useState('');
  const [pincode, setPincode] = useState('');

  // Fetch addresses
  const { data: addressRes, refetch: refetchAddresses } = useQuery({
    queryKey: ['my-addresses'],
    queryFn: () => apiClient.get('/users/addresses'),
  });

  const addresses = addressRes?.data || [];

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    try {
      const res = await apiClient.put('/users/profile', {
        firstName,
        lastName,
        city,
        bio,
      });
      if (res?.data) {
        updateUser({ ...user, profile: res.data });
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
      }
    } catch (err) {
      alert('Error updating profile');
    }
  };

  const handleAddAddress = async (e) => {
    e.preventDefault();
    try {
      await apiClient.post('/users/addresses', {
        label: 'Home',
        street,
        city: addrCity,
        state: addrState,
        pincode,
        isDefault: addresses.length === 0,
      });
      setShowAddressForm(false);
      setStreet('');
      setAddrCity('');
      setAddrState('');
      setPincode('');
      refetchAddresses();
    } catch (err) {
      alert('Error saving address');
    }
  };

  const handleDeleteAddress = async (id) => {
    if (window.confirm('Delete address?')) {
      await apiClient.delete(`/users/addresses/${id}`);
      refetchAddresses();
    }
  };

  return (
    <DashboardLayout role="CUSTOMER">
      <div className="max-w-4xl mx-auto space-y-8">
        <div>
          <h1 className="text-2xl font-black text-blue-950">Customer Profile & Settings</h1>
          <p className="text-xs text-slate-400 mt-1">Manage personal info, contact details, and delivery addresses.</p>
        </div>

        {/* Profile Card */}
        <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200">
          <h3 className="text-lg font-bold text-blue-950 mb-6">Personal Details</h3>

          {saveSuccess && (
            <div className="mb-4 p-3 rounded-xl bg-emerald-50 text-emerald-700 text-xs font-bold flex items-center">
              <CheckCircle2 className="w-4 h-4 mr-2" /> Profile updated successfully!
            </div>
          )}

          <form onSubmit={handleUpdateProfile} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">First Name</label>
                <input
                  type="text"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Last Name</label>
                <input
                  type="text"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Mobile Number</label>
                <input
                  type="text"
                  disabled
                  value={user?.phone || ''}
                  className="w-full px-4 py-2.5 bg-slate-100 border border-slate-200 rounded-xl text-sm font-medium text-slate-500 cursor-not-allowed"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">City / Region</label>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">Short Bio</label>
              <textarea
                rows="2"
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
              ></textarea>
            </div>

            <button
              type="submit"
              className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-xs"
            >
              Save Profile Changes
            </button>
          </form>
        </div>

        {/* Addresses */}
        <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-blue-950">Saved Delivery & Service Addresses</h3>
            <button
              onClick={() => setShowAddressForm(!showAddressForm)}
              className="inline-flex items-center space-x-1 text-xs font-bold text-blue-600 hover:text-blue-700"
            >
              <Plus className="w-4 h-4" />
              <span>Add New Address</span>
            </button>
          </div>

          {showAddressForm && (
            <form onSubmit={handleAddAddress} className="mb-6 p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Street Address</label>
                <input
                  type="text"
                  required
                  value={street}
                  onChange={(e) => setStreet(e.target.value)}
                  placeholder="e.g. Flat 102, Palm Heights"
                  className="w-full px-4 py-2 bg-white border border-slate-200 rounded-lg text-xs"
                />
              </div>
              <div className="grid grid-cols-3 gap-2">
                <input
                  type="text"
                  required
                  placeholder="City"
                  value={addrCity}
                  onChange={(e) => setAddrCity(e.target.value)}
                  className="px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs"
                />
                <input
                  type="text"
                  required
                  placeholder="State"
                  value={addrState}
                  onChange={(e) => setAddrState(e.target.value)}
                  className="px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs"
                />
                <input
                  type="text"
                  required
                  placeholder="Pincode"
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  className="px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs"
                />
              </div>
              <div className="flex justify-end space-x-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddressForm(false)}
                  className="px-4 py-1.5 text-xs text-slate-500 font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-blue-600 text-white rounded-lg text-xs font-bold"
                >
                  Save Address
                </button>
              </div>
            </form>
          )}

          <div className="space-y-3">
            {addresses.map((addr) => (
              <div key={addr.id} className="p-4 rounded-xl border border-slate-200 flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-blue-600">{addr.label || 'Address'}</span>
                  <p className="text-xs text-slate-700 font-medium mt-0.5">{addr.street}</p>
                  <p className="text-[11px] text-slate-400">{addr.city}, {addr.state} - {addr.pincode}</p>
                </div>
                <button
                  onClick={() => handleDeleteAddress(addr.id)}
                  className="p-2 text-slate-400 hover:text-red-500"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

