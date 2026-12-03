import React from 'react';
import { Navbar } from '../../components/layout/Navbar';
import { Footer } from '../../components/layout/Footer';
import { ShieldCheck, Target, Users, Zap, HeartHandshake } from 'lucide-react';

export const AboutPage = () => {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex-1">
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-600">Our Story & Mission</span>
          <h1 className="text-4xl sm:text-5xl font-black text-blue-950 mt-2">
            Democratizing Rentals & Services Across India
          </h1>
          <p className="text-slate-600 text-base sm:text-lg mt-4 leading-relaxed">
            KroRent was created on a single belief: you shouldn't need six different fragmented apps to rent a car, hire an electrician, borrow a hammer drill, or book a weekend homestay.
          </p>
        </div>

        {/* Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="bg-blue-50/60 p-8 rounded-2xl border border-blue-100">
            <Target className="w-8 h-8 text-blue-600 mb-4" />
            <h3 className="text-lg font-bold text-blue-950">One Unified Standard</h3>
            <p className="text-slate-600 text-sm mt-2 leading-relaxed">
              Standardized pricing, transparent security deposits, and uniform escrow protection regardless of category.
            </p>
          </div>

          <div className="bg-sky-50/60 p-8 rounded-2xl border border-sky-100">
            <ShieldCheck className="w-8 h-8 text-blue-600 mb-4" />
            <h3 className="text-lg font-bold text-blue-950">Verified & Accountable</h3>
            <p className="text-slate-600 text-sm mt-2 leading-relaxed">
              Every provider is vetted using Aadhaar, PAN, and trade certifications to guarantee safety and professional conduct.
            </p>
          </div>

          <div className="bg-blue-50/60 p-8 rounded-2xl border border-blue-100">
            <HeartHandshake className="w-8 h-8 text-blue-600 mb-4" />
            <h3 className="text-lg font-bold text-blue-950">Empowering Local Livelihoods</h3>
            <p className="text-slate-600 text-sm mt-2 leading-relaxed">
              Enabling skilled tradespeople, independent vehicle owners, and small rental shops to access thousands of customers digitally.
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="bg-slate-900 rounded-3xl p-8 sm:p-12 text-white grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
          <div>
            <div className="text-3xl sm:text-4xl font-black text-blue-400">6+</div>
            <div className="text-xs text-slate-300 font-semibold mt-1">Core Rental Verticals</div>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-black text-blue-400">100%</div>
            <div className="text-xs text-slate-300 font-semibold mt-1">KYC Verified Partners</div>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-black text-blue-400">₹0</div>
            <div className="text-xs text-slate-300 font-semibold mt-1">Hidden Convenience Fees</div>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-black text-blue-400">24/7</div>
            <div className="text-xs text-slate-300 font-semibold mt-1">Live Customer Care</div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

