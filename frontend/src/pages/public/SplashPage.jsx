import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Car, 
  Home, 
  Briefcase, 
  UserCheck, 
  Building2, 
  Grid,
  ShieldCheck, 
  Lock, 
  Headphones,
  ArrowRight
} from 'lucide-react';

export const SplashPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50/80 via-sky-50/40 to-white flex flex-col justify-between p-6 sm:p-10 font-sans">
      {/* Top Bar */}
      <div className="flex items-center justify-between max-w-md mx-auto w-full">
        <span className="text-xs font-bold text-slate-400">9:41</span>
        <Link
          to="/onboarding"
          className="text-xs font-bold text-blue-600 hover:text-blue-700 bg-blue-50 px-3 py-1 rounded-full"
        >
          Skip to Tour →
        </Link>
      </div>

      {/* Main Content Container (Mobile Screen 1) */}
      <div className="max-w-md mx-auto w-full text-center space-y-6 my-auto py-6">
        {/* Brand Logo and Title */}
        <div className="space-y-2">
          <div className="w-16 h-16 rounded-2xl bg-blue-600 text-white flex items-center justify-center font-black text-3xl mx-auto shadow-lg shadow-blue-500/25">
            K
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-blue-950 tracking-tight">
            Kro<span className="text-blue-600">Rent</span>
          </h1>
          <h2 className="text-lg font-bold text-slate-800">
            Everything You Need <br /> In One Place
          </h2>
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
            Rent · Hire · Work · Earn
          </p>
        </div>

        {/* 6 Categories Grid matching Screen 1 in design */}
        <div className="grid grid-cols-3 gap-3 pt-4">
          <div className="bg-white p-3.5 rounded-2xl border border-slate-100 shadow-xs flex flex-col items-center">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-1.5">
              <Car className="w-5 h-5" />
            </div>
            <span className="text-[11px] font-bold text-slate-700">Vehicles</span>
          </div>

          <div className="bg-white p-3.5 rounded-2xl border border-slate-100 shadow-xs flex flex-col items-center">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-1.5">
              <Home className="w-5 h-5" />
            </div>
            <span className="text-[11px] font-bold text-slate-700">Home Items</span>
          </div>

          <div className="bg-white p-3.5 rounded-2xl border border-slate-100 shadow-xs flex flex-col items-center">
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center mb-1.5">
              <Briefcase className="w-5 h-5" />
            </div>
            <span className="text-[11px] font-bold text-slate-700">Workers</span>
          </div>

          <div className="bg-white p-3.5 rounded-2xl border border-slate-100 shadow-xs flex flex-col items-center">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-1.5">
              <UserCheck className="w-5 h-5" />
            </div>
            <span className="text-[11px] font-bold text-slate-700">Drivers & Care</span>
          </div>

          <div className="bg-white p-3.5 rounded-2xl border border-slate-100 shadow-xs flex flex-col items-center">
            <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center mb-1.5">
              <Building2 className="w-5 h-5" />
            </div>
            <span className="text-[11px] font-bold text-slate-700">Hotels & Flats</span>
          </div>

          <div className="bg-white p-3.5 rounded-2xl border border-slate-100 shadow-xs flex flex-col items-center">
            <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-600 flex items-center justify-center mb-1.5">
              <Grid className="w-5 h-5" />
            </div>
            <span className="text-[11px] font-bold text-slate-700">Other Services</span>
          </div>
        </div>

        {/* 3 Trust Badges */}
        <div className="grid grid-cols-3 gap-2 pt-4 border-t border-slate-100">
          <div className="flex flex-col items-center text-center">
            <ShieldCheck className="w-4 h-4 text-blue-600 mb-1" />
            <span className="text-[10px] font-bold text-slate-600">Verified Services</span>
          </div>
          <div className="flex flex-col items-center text-center">
            <Lock className="w-4 h-4 text-emerald-600 mb-1" />
            <span className="text-[10px] font-bold text-slate-600">Safe & Secure Payments</span>
          </div>
          <div className="flex flex-col items-center text-center">
            <Headphones className="w-4 h-4 text-purple-600 mb-1" />
            <span className="text-[10px] font-bold text-slate-600">24/7 Support</span>
          </div>
        </div>

        {/* CTA */}
        <div className="pt-2">
          <Link
            to="/onboarding"
            className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-sm rounded-2xl shadow-md shadow-blue-500/25 transition-all flex items-center justify-center space-x-2"
          >
            <span>Explore KroRent</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Footer */}
      <footer className="text-center text-[11px] text-slate-400 max-w-md mx-auto w-full">
        Trusted by 50,000+ customers & verified partners across India
      </footer>
    </div>
  );
};

export default SplashPage;
