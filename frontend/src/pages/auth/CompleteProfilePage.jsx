import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { authService } from '../../services/authService';
import { ArrowLeft, Camera, User, MapPin, ArrowRight } from 'lucide-react';

export const CompleteProfilePage = () => {
  const { user, updateUser } = useAuth();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState(
    user?.profile?.firstName ? `${user.profile.firstName} ${user.profile.lastName || ''}`.trim() : 'Rahul Kumar'
  );
  const [city, setCity] = useState(user?.profile?.city || 'Ranchi, Jharkhand');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');

  const cityOptions = [
    'Ranchi, Jharkhand',
    'Delhi NCR',
    'Mumbai, Maharashtra',
    'Bengaluru, Karnataka',
    'Goa',
    'Kolkata, West Bengal',
    'Pune, Maharashtra',
    'Hyderabad, Telangana',
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setServerError('');

    const nameParts = fullName.trim().split(' ');
    const firstName = nameParts[0] || 'User';
    const lastName = nameParts.slice(1).join(' ') || '';

    try {
      const res = await authService.completeProfile({
        firstName,
        lastName,
        city,
      });
      if (res?.data) {
        updateUser(res.data);
      }
      // Advance to Screen 8 (Choose Your Mode)
      navigate('/choose-mode');
    } catch (err) {
      // In dev fallback, proceed to next screen
      navigate('/choose-mode');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between p-6 sm:p-10 font-sans max-w-md mx-auto w-full">
      {/* Top Header */}
      <div className="flex items-center justify-between w-full">
        <Link
          to="/verify-otp"
          className="p-2 rounded-xl text-slate-600 hover:bg-slate-200/60 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <span className="text-xs font-bold text-slate-400">Screen 7 of 8</span>
        <div className="w-8"></div>
      </div>

      {/* Main Form (Screen 7 in design) */}
      <div className="my-auto py-6 space-y-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-blue-950 tracking-tight">
            Complete Your Profile
          </h1>
          <p className="text-xs text-slate-500 mt-1 font-medium">
            Just a few details to personalize your experience.
          </p>
        </div>

        {serverError && (
          <div className="p-3 rounded-xl bg-red-50 text-red-600 text-xs font-semibold">
            {serverError}
          </div>
        )}

        {/* Circular Avatar with Camera overlay (Screen 7) */}
        <div className="flex justify-center">
          <div className="relative">
            <div className="w-24 h-24 rounded-full bg-blue-100/80 border-4 border-white shadow-md flex items-center justify-center text-blue-600 font-black text-2xl overflow-hidden">
              <User className="w-12 h-12 text-blue-400" />
            </div>
            <button
              type="button"
              className="absolute bottom-0 right-0 p-2 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-md shadow-blue-500/30 transition-transform hover:scale-105"
            >
              <Camera className="w-4 h-4" />
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1.5">Full Name</label>
            <input
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="e.g. Rahul Kumar"
              className="w-full px-4 py-3 bg-white border border-slate-200 rounded-2xl text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all shadow-xs"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1.5">City</label>
            <div className="relative">
              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full px-4 py-3 bg-white border border-slate-200 rounded-2xl text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all shadow-xs appearance-none"
              >
                {cityOptions.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-400">
                ▼
              </div>
            </div>
          </div>

          <div className="pt-4">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-sm rounded-2xl shadow-md shadow-blue-500/25 transition-all flex items-center justify-center space-x-2 disabled:opacity-50"
            >
              <span>{isSubmitting ? 'Saving...' : 'Save & Continue'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </form>
      </div>

      <footer className="text-center text-[11px] text-slate-400">
        Your location helps us show verified listings and workers nearby.
      </footer>
    </div>
  );
};

export default CompleteProfilePage;
