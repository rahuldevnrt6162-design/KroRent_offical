import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { 
  ArrowLeft, 
  ArrowRight, 
  ShoppingBag, 
  Store, 
  Repeat, 
  CheckCircle2 
} from 'lucide-react';

export const ChooseModePage = () => {
  const { user, updateUser } = useAuth();
  const navigate = useNavigate();

  // Selected mode: 'customer' | 'provider' | 'both' (Matching Screen 8)
  const [mode, setMode] = useState('customer');

  const options = [
    {
      id: 'customer',
      title: 'Customer',
      subtitle: 'Rent / Book Services',
      description: 'Book vehicles, equipment, workers & apartments easily.',
      icon: ShoppingBag,
      iconColor: 'bg-blue-50 text-blue-600',
    },
    {
      id: 'provider',
      title: 'Provider',
      subtitle: 'List Services & Earn',
      description: 'Monetize your fleet, trade skills, tools or property.',
      icon: Store,
      iconColor: 'bg-emerald-50 text-emerald-600',
    },
    {
      id: 'both',
      title: 'Both',
      subtitle: 'Book and Earn',
      description: 'Switch anytime between renting items and offering services.',
      icon: Repeat,
      iconColor: 'bg-purple-50 text-purple-600',
    },
  ];

  const handleContinue = () => {
    if (mode === 'provider') {
      navigate('/provider/dashboard');
    } else {
      navigate('/customer/dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between p-6 sm:p-10 font-sans max-w-md mx-auto w-full">
      {/* Top Header */}
      <div className="flex items-center justify-between w-full">
        <Link
          to="/complete-profile"
          className="p-2 rounded-xl text-slate-600 hover:bg-slate-200/60 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <span className="text-xs font-bold text-slate-400">Screen 8 of 8</span>
        <div className="w-8"></div>
      </div>

      {/* Main Content (Screen 8 in design) */}
      <div className="my-auto py-6 space-y-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-blue-950 tracking-tight">
            How do you want to use KroRent?
          </h1>
          <p className="text-xs text-slate-500 mt-1 font-medium">
            Select your primary objective. You can always switch modes later.
          </p>
        </div>

        {/* 3 Mode Cards */}
        <div className="space-y-3">
          {options.map((opt) => {
            const Icon = opt.icon;
            const isSelected = mode === opt.id;
            return (
              <div
                key={opt.id}
                onClick={() => setMode(opt.id)}
                className={`p-4 rounded-2xl border-2 cursor-pointer transition-all flex items-center justify-between ${
                  isSelected
                    ? 'bg-white border-blue-600 shadow-md shadow-blue-500/10'
                    : 'bg-white border-slate-200 hover:border-slate-300 shadow-xs'
                }`}
              >
                <div className="flex items-center space-x-3.5">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${opt.iconColor}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm leading-snug">{opt.title}</h3>
                    <p className="text-xs font-semibold text-blue-600">{opt.subtitle}</p>
                    <p className="text-[11px] text-slate-400 mt-0.5">{opt.description}</p>
                  </div>
                </div>

                {/* Radio selection indicator */}
                <div
                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                    isSelected ? 'border-blue-600 bg-blue-600' : 'border-slate-300 bg-white'
                  }`}
                >
                  {isSelected && <div className="w-2 h-2 rounded-full bg-white"></div>}
                </div>
              </div>
            );
          })}
        </div>

        {/* Continue Button */}
        <div className="pt-2">
          <button
            onClick={handleContinue}
            className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-sm rounded-2xl shadow-md shadow-blue-500/25 transition-all flex items-center justify-center space-x-2"
          >
            <span>Continue</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <footer className="text-center text-[11px] text-slate-400">
        You can toggle your mode anytime from your profile settings.
      </footer>
    </div>
  );
};

export default ChooseModePage;
