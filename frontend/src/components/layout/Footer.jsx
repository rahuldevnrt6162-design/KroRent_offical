import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Car, 
  Bike, 
  Home, 
  Briefcase, 
  Building2, 
  UserCheck, 
  ShieldCheck, 
  Headphones, 
  Lock 
} from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Trust Badges */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-12 border-b border-slate-800 text-center md:text-left">
          <div className="flex items-center space-x-4 bg-slate-800/40 p-4 rounded-2xl border border-slate-800">
            <div className="w-12 h-12 rounded-xl bg-blue-600/20 text-blue-400 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-white font-semibold text-sm">100% Verified Providers</h4>
              <p className="text-xs text-slate-400 mt-0.5">Government ID and background verification for all partners.</p>
            </div>
          </div>

          <div className="flex items-center space-x-4 bg-slate-800/40 p-4 rounded-2xl border border-slate-800">
            <div className="w-12 h-12 rounded-xl bg-blue-600/20 text-blue-400 flex items-center justify-center shrink-0">
              <Lock className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-white font-semibold text-sm">Safe & Transparent Escrow</h4>
              <p className="text-xs text-slate-400 mt-0.5">Payments released upon successful service delivery.</p>
            </div>
          </div>

          <div className="flex items-center space-x-4 bg-slate-800/40 p-4 rounded-2xl border border-slate-800">
            <div className="w-12 h-12 rounded-xl bg-blue-600/20 text-blue-400 flex items-center justify-center shrink-0">
              <Headphones className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-white font-semibold text-sm">24/7 Dedicated Support</h4>
              <p className="text-xs text-slate-400 mt-0.5">Instant booking assistance and resolution anytime.</p>
            </div>
          </div>
        </div>

        {/* Footer Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 py-12">
          {/* Brand Info */}
          <div className="col-span-2">
            <div className="flex items-center space-x-2.5">
              <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white font-black text-lg">
                K
              </div>
              <span className="text-2xl font-black text-white tracking-tight">
                Kro<span className="text-blue-400">Rent</span>
              </span>
            </div>
            <p className="text-sm text-slate-400 mt-3 max-w-sm">
              Everything You Need in One Place. The unified marketplace for vehicle rentals, daily wage helpers, power equipment, drivers, and holiday apartments.
            </p>
            <div className="mt-4 text-xs font-semibold tracking-wider uppercase text-blue-400">
              Rent · Hire · Work · Earn
            </div>
          </div>

          {/* Categories */}
          <div>
            <h5 className="text-white font-semibold text-sm mb-4">Categories</h5>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li><Link to="/services/vehicle-rentals" className="hover:text-blue-400">Vehicle Rentals</Link></li>
              <li><Link to="/services/bike-rentals" className="hover:text-blue-400">Bike & Scooter Rentals</Link></li>
              <li><Link to="/services/equipment-rentals" className="hover:text-blue-400">Equipment & Tools</Link></li>
              <li><Link to="/services/workers-and-pros" className="hover:text-blue-400">Daily Wage Workers</Link></li>
              <li><Link to="/services/drivers-and-caretakers" className="hover:text-blue-400">Drivers & Chauffeurs</Link></li>
              <li><Link to="/services/accommodation" className="hover:text-blue-400">Flats & Accommodation</Link></li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h5 className="text-white font-semibold text-sm mb-4">Company</h5>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li><Link to="/about" className="hover:text-blue-400">About KroRent</Link></li>
              <li><Link to="/contact" className="hover:text-blue-400">Help & Support</Link></li>
              <li><Link to="/onboarding" className="hover:text-blue-400">How It Works</Link></li>
              <li><Link to="/register?mode=provider" className="hover:text-blue-400">Become a Provider</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h5 className="text-white font-semibold text-sm mb-4">Trust & Legal</h5>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li><a href="#" className="hover:text-blue-400">Terms of Service</a></li>
              <li><a href="#" className="hover:text-blue-400">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-blue-400">Refund Guarantee</a></li>
              <li><a href="#" className="hover:text-blue-400">Safety Standards</a></li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 border-t border-slate-800 text-xs text-slate-500 flex flex-col md:flex-row items-center justify-between">
          <p>© {new Date().getFullYear()} KroRent Technologies Pvt Ltd. All rights reserved.</p>
          <p className="mt-2 md:mt-0">Designed for speed, reliability & security.</p>
        </div>
      </div>
    </footer>
  );
};

