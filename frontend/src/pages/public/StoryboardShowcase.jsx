import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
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
  ArrowRight, 
  ArrowLeft, 
  Users, 
  Store, 
  Search, 
  MapPin, 
  Star, 
  CheckCircle2, 
  Calendar, 
  CreditCard, 
  Phone, 
  ChevronRight, 
  ChevronDown, 
  Plus, 
  Clock, 
  Sparkles, 
  Upload, 
  Check, 
  Share2, 
  Heart, 
  Eye, 
  Smartphone, 
  Camera, 
  Bell, 
  Compass, 
  MessageSquare, 
  Wallet, 
  Settings, 
  HelpCircle, 
  Layers,
  ArrowUpRight,
  Shield,
  X
} from 'lucide-react';

export const StoryboardShowcase = () => {
  const navigate = useNavigate();
  const [activeScreen, setActiveScreen] = useState(1);
  const [viewMode, setViewMode] = useState('simulator'); // 'simulator' or 'grid'

  // Screen 5 tab
  const [authTab, setAuthTab] = useState('mobile');
  // Screen 8 selection
  const [selectedMode, setSelectedMode] = useState('Customer');
  // Screen 13 add-ons
  const [driverAddon, setDriverAddon] = useState(false);
  const [gpsAddon, setGpsAddon] = useState(false);
  // Screen 14 payment method & promo
  const [paymentMethod, setPaymentMethod] = useState('UPI');
  const [applyFreeTrial, setApplyFreeTrial] = useState(true);
  // Screen 16 tracking tab
  const [trackingTab, setTrackingTab] = useState('Upcoming');
  // Screen 21 bookings tab
  const [providerBookingTab, setProviderBookingTab] = useState('Pending');
  const [acceptedBookings, setAcceptedBookings] = useState({});

  const screens = [
    { num: 1, title: 'Splash Screen', group: 'Auth & Onboarding', color: 'bg-blue-600' },
    { num: 2, title: 'Onboarding (1/3)', group: 'Auth & Onboarding', color: 'bg-blue-600' },
    { num: 3, title: 'Onboarding (2/3)', group: 'Auth & Onboarding', color: 'bg-blue-600' },
    { num: 4, title: 'Onboarding (3/3)', group: 'Auth & Onboarding', color: 'bg-blue-600' },
    { num: 5, title: 'Login / Register', group: 'Auth & Onboarding', color: 'bg-blue-600' },
    { num: 6, title: 'Verify OTP', group: 'Auth & Onboarding', color: 'bg-blue-600' },
    { num: 7, title: 'Complete Profile', group: 'Auth & Onboarding', color: 'bg-blue-600' },
    { num: 8, title: 'Choose Mode', group: 'Auth & Onboarding', color: 'bg-blue-600' },
    { num: 9, title: 'Customer Home', group: 'Customer Flow', color: 'bg-sky-600' },
    { num: 10, title: 'Select Category', group: 'Customer Flow', color: 'bg-sky-600' },
    { num: 11, title: 'Browse & Filter', group: 'Customer Flow', color: 'bg-sky-600' },
    { num: 12, title: 'View Details', group: 'Customer Flow', color: 'bg-sky-600' },
    { num: 13, title: 'Booking Details', group: 'Customer Flow', color: 'bg-sky-600' },
    { num: 14, title: 'Payment', group: 'Customer Flow', color: 'bg-sky-600' },
    { num: 16, title: 'Track Booking', group: 'Customer Flow', color: 'bg-sky-600' },
    { num: 17, title: 'Provider Dashboard', group: 'Provider Flow', color: 'bg-emerald-600' },
    { num: 18, title: 'Add Listing Category', group: 'Provider Flow', color: 'bg-emerald-600' },
    { num: 19, title: 'Create Listing (Vehicle)', group: 'Provider Flow', color: 'bg-emerald-600' },
    { num: 20, title: 'Listing Preview', group: 'Provider Flow', color: 'bg-emerald-600' },
    { num: 21, title: 'Manage Bookings', group: 'Provider Flow', color: 'bg-emerald-600' },
    { num: 22, title: 'Earnings & Metrics', group: 'Provider Flow', color: 'bg-emerald-600' },
    { num: 23, title: 'Profile & Settings', group: 'Provider Flow', color: 'bg-emerald-600' },
  ];

  // Helper to render individual screen mockup
  const renderScreenContent = (screenNum) => {
    switch (screenNum) {
      // -------------------------------------------------------------
      // SCREEN 1: SPLASH SCREEN
      // -------------------------------------------------------------
      case 1:
        return (
          <div className="h-full flex flex-col justify-between p-6 bg-gradient-to-b from-blue-50/90 via-sky-50/40 to-white text-slate-800">
            {/* Top Bar */}
            <div className="flex items-center justify-between text-xs font-bold text-slate-400">
              <span>9:41</span>
              <button onClick={() => setActiveScreen(2)} className="text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full hover:bg-blue-100">
                Skip →
              </button>
            </div>

            {/* Brand Logo & Name */}
            <div className="text-center space-y-2 my-auto">
              <div className="w-16 h-16 rounded-2xl bg-blue-600 text-white flex items-center justify-center font-black text-3xl mx-auto shadow-lg shadow-blue-500/30">
                K
              </div>
              <h1 className="text-3xl font-black text-blue-950 tracking-tight">
                Kro<span className="text-blue-600">Rent</span>
              </h1>
              <h2 className="text-base font-extrabold text-slate-900 leading-snug">
                Everything You Need <br /> In One Place
              </h2>
              <p className="text-[11px] font-bold uppercase tracking-wider text-blue-600">
                Rent · Hire · Work · Earn
              </p>

              {/* 6 Categories Grid */}
              <div className="grid grid-cols-3 gap-2.5 pt-5 max-w-xs mx-auto">
                <div className="bg-white p-3 rounded-2xl border border-slate-100 shadow-xs flex flex-col items-center">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-1">
                    <Car className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-bold text-slate-700">Vehicles</span>
                </div>
                <div className="bg-white p-3 rounded-2xl border border-slate-100 shadow-xs flex flex-col items-center">
                  <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center mb-1">
                    <Home className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-bold text-slate-700">Home Items</span>
                </div>
                <div className="bg-white p-3 rounded-2xl border border-slate-100 shadow-xs flex flex-col items-center">
                  <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center mb-1">
                    <Briefcase className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-bold text-slate-700">Workers</span>
                </div>
                <div className="bg-white p-3 rounded-2xl border border-slate-100 shadow-xs flex flex-col items-center">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-1">
                    <UserCheck className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-bold text-slate-700">Drivers & Care</span>
                </div>
                <div className="bg-white p-3 rounded-2xl border border-slate-100 shadow-xs flex flex-col items-center">
                  <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center mb-1">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-bold text-slate-700">Hotels & Flats</span>
                </div>
                <div className="bg-white p-3 rounded-2xl border border-slate-100 shadow-xs flex flex-col items-center">
                  <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-600 flex items-center justify-center mb-1">
                    <Grid className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-bold text-slate-700">Other Services</span>
                </div>
              </div>

              {/* Trust Badges */}
              <div className="grid grid-cols-3 gap-1 pt-4 border-t border-slate-100">
                <div className="flex flex-col items-center text-center">
                  <ShieldCheck className="w-4 h-4 text-blue-600 mb-0.5" />
                  <span className="text-[10px] font-bold text-slate-600">Verified Services</span>
                </div>
                <div className="flex flex-col items-center text-center">
                  <Lock className="w-4 h-4 text-emerald-600 mb-0.5" />
                  <span className="text-[10px] font-bold text-slate-600">Safe Payments</span>
                </div>
                <div className="flex flex-col items-center text-center">
                  <Headphones className="w-4 h-4 text-purple-600 mb-0.5" />
                  <span className="text-[10px] font-bold text-slate-600">24/7 Support</span>
                </div>
              </div>
            </div>

            {/* Bottom Button */}
            <button
              onClick={() => setActiveScreen(2)}
              className="w-full py-3.5 bg-blue-600 text-white font-extrabold text-sm rounded-2xl shadow-md shadow-blue-500/25 flex items-center justify-center space-x-2"
            >
              <span>Explore KroRent</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        );

      // -------------------------------------------------------------
      // SCREEN 2: ONBOARDING 1/3 (Rent Anything)
      // -------------------------------------------------------------
      case 2:
        return (
          <div className="h-full flex flex-col justify-between p-6 bg-white text-slate-800">
            <div className="flex items-center justify-between text-xs font-bold text-slate-400">
              <button onClick={() => setActiveScreen(1)} className="p-1"><ArrowLeft className="w-4 h-4 text-slate-600" /></button>
              <button onClick={() => setActiveScreen(5)} className="text-blue-600 hover:underline">Skip</button>
            </div>

            <div className="text-center space-y-4 my-auto">
              <div className="w-56 h-56 mx-auto rounded-3xl overflow-hidden bg-blue-50 flex items-center justify-center p-4">
                <img
                  src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=500&q=80"
                  alt="Rent Anything"
                  className="w-full h-full object-cover rounded-2xl shadow-sm"
                />
              </div>
              <h2 className="text-2xl font-black text-blue-950">Rent Anything</h2>
              <p className="text-xs text-slate-500 max-w-xs mx-auto">
                Vehicles, home items, hotels, flats and more.
              </p>
              {/* Stepper dots */}
              <div className="flex justify-center space-x-2 pt-2">
                <span className="w-6 h-2 rounded-full bg-blue-600"></span>
                <span className="w-2 h-2 rounded-full bg-slate-200"></span>
                <span className="w-2 h-2 rounded-full bg-slate-200"></span>
              </div>
            </div>

            <button
              onClick={() => setActiveScreen(3)}
              className="w-full py-3.5 bg-blue-600 text-white font-extrabold text-sm rounded-2xl shadow-md shadow-blue-500/25 flex items-center justify-center space-x-2"
            >
              <span>Next</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        );

      // -------------------------------------------------------------
      // SCREEN 3: ONBOARDING 2/3 (Hire Trusted People)
      // -------------------------------------------------------------
      case 3:
        return (
          <div className="h-full flex flex-col justify-between p-6 bg-white text-slate-800">
            <div className="flex items-center justify-between text-xs font-bold text-slate-400">
              <button onClick={() => setActiveScreen(2)} className="p-1"><ArrowLeft className="w-4 h-4 text-slate-600" /></button>
              <button onClick={() => setActiveScreen(5)} className="text-blue-600 hover:underline">Skip</button>
            </div>

            <div className="text-center space-y-4 my-auto">
              <div className="w-56 h-56 mx-auto rounded-3xl overflow-hidden bg-amber-50 flex items-center justify-center p-4">
                <img
                  src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=500&q=80"
                  alt="Hire Trusted People"
                  className="w-full h-full object-cover rounded-2xl shadow-sm"
                />
              </div>
              <h2 className="text-2xl font-black text-blue-950">Hire Trusted People</h2>
              <p className="text-xs text-slate-500 max-w-xs mx-auto">
                Workers, drivers and caretakers for your everyday needs.
              </p>
              {/* Stepper dots */}
              <div className="flex justify-center space-x-2 pt-2">
                <span className="w-2 h-2 rounded-full bg-slate-200"></span>
                <span className="w-6 h-2 rounded-full bg-blue-600"></span>
                <span className="w-2 h-2 rounded-full bg-slate-200"></span>
              </div>
            </div>

            <button
              onClick={() => setActiveScreen(4)}
              className="w-full py-3.5 bg-blue-600 text-white font-extrabold text-sm rounded-2xl shadow-md shadow-blue-500/25 flex items-center justify-center space-x-2"
            >
              <span>Next</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        );

      // -------------------------------------------------------------
      // SCREEN 4: ONBOARDING 3/3 (List & Earn)
      // -------------------------------------------------------------
      case 4:
        return (
          <div className="h-full flex flex-col justify-between p-6 bg-white text-slate-800">
            <div className="flex items-center justify-between text-xs font-bold text-slate-400">
              <button onClick={() => setActiveScreen(3)} className="p-1"><ArrowLeft className="w-4 h-4 text-slate-600" /></button>
              <button onClick={() => setActiveScreen(5)} className="text-blue-600 hover:underline">Skip</button>
            </div>

            <div className="text-center space-y-4 my-auto">
              <div className="w-56 h-56 mx-auto rounded-3xl overflow-hidden bg-emerald-50 flex items-center justify-center p-4">
                <img
                  src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=500&q=80"
                  alt="List & Earn"
                  className="w-full h-full object-cover rounded-2xl shadow-sm"
                />
              </div>
              <h2 className="text-2xl font-black text-blue-950">List & Earn</h2>
              <p className="text-xs text-slate-500 max-w-xs mx-auto">
                List your vehicle, items, property or services.
              </p>
              {/* Stepper dots */}
              <div className="flex justify-center space-x-2 pt-2">
                <span className="w-2 h-2 rounded-full bg-slate-200"></span>
                <span className="w-2 h-2 rounded-full bg-slate-200"></span>
                <span className="w-6 h-2 rounded-full bg-blue-600"></span>
              </div>
            </div>

            <button
              onClick={() => setActiveScreen(5)}
              className="w-full py-3.5 bg-blue-600 text-white font-extrabold text-sm rounded-2xl shadow-md shadow-blue-500/25 flex items-center justify-center space-x-2"
            >
              <span>Get Started</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        );

      // -------------------------------------------------------------
      // SCREEN 5: LOGIN / REGISTER
      // -------------------------------------------------------------
      case 5:
        return (
          <div className="h-full flex flex-col justify-between p-6 bg-white text-slate-800">
            <div className="text-center space-y-2 pt-4">
              <h1 className="text-2xl font-black text-blue-950">
                Kro<span className="text-blue-600">Rent</span>
              </h1>
              <h2 className="text-lg font-bold text-slate-900">Welcome Back!</h2>
              <p className="text-xs text-slate-500">Login or create your account</p>
            </div>

            <div className="space-y-4 my-auto">
              {/* Tab Selector */}
              <div className="flex bg-slate-100 p-1 rounded-xl">
                <button
                  onClick={() => setAuthTab('mobile')}
                  className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${
                    authTab === 'mobile' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-600'
                  }`}
                >
                  Mobile
                </button>
                <button
                  onClick={() => setAuthTab('email')}
                  className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${
                    authTab === 'email' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-600'
                  }`}
                >
                  Email
                </button>
              </div>

              {/* Phone Input with +91 flag */}
              {authTab === 'mobile' ? (
                <div className="flex items-center border border-slate-200 rounded-xl px-3 py-2.5 bg-slate-50 focus-within:border-blue-500">
                  <span className="text-xs font-bold text-slate-700 flex items-center mr-2 border-r border-slate-200 pr-2">
                    🇮🇳 +91
                  </span>
                  <input
                    type="tel"
                    defaultValue="98765 43210"
                    className="w-full bg-transparent text-sm font-bold text-slate-900 focus:outline-none"
                  />
                </div>
              ) : (
                <input
                  type="email"
                  defaultValue="customer@krorent.com"
                  className="w-full border border-slate-200 rounded-xl px-3 py-2.5 bg-slate-50 text-sm font-semibold text-slate-900 focus:outline-none"
                />
              )}

              <button
                onClick={() => setActiveScreen(6)}
                className="w-full py-3.5 bg-blue-600 text-white font-extrabold text-sm rounded-xl shadow-md shadow-blue-500/25"
              >
                Continue
              </button>

              <div className="relative text-center my-3">
                <span className="bg-white px-2 text-[11px] font-semibold text-slate-400">or continue with</span>
                <div className="absolute inset-y-1/2 left-0 right-0 border-t border-slate-100 -z-10"></div>
              </div>

              {/* Social Login */}
              <div className="grid grid-cols-2 gap-2">
                <button className="flex items-center justify-center space-x-2 py-2.5 border border-slate-200 rounded-xl text-xs font-bold hover:bg-slate-50">
                  <span className="text-red-500 font-black">G</span>
                  <span>Google</span>
                </button>
                <button className="flex items-center justify-center space-x-2 py-2.5 border border-slate-200 rounded-xl text-xs font-bold hover:bg-slate-50">
                  <span className="text-slate-900 font-black"></span>
                  <span>Apple</span>
                </button>
              </div>
            </div>

            <p className="text-[10px] text-center text-slate-400 pb-2">
              By continuing, you agree to our <br />
              <span className="text-blue-600 font-semibold underline">Terms & Conditions</span> and <span className="text-blue-600 font-semibold underline">Privacy Policy</span>
            </p>
          </div>
        );

      // -------------------------------------------------------------
      // SCREEN 6: VERIFY OTP
      // -------------------------------------------------------------
      case 6:
        return (
          <div className="h-full flex flex-col justify-between p-6 bg-white text-slate-800">
            <div className="flex items-center text-xs font-bold text-slate-400">
              <button onClick={() => setActiveScreen(5)} className="p-1"><ArrowLeft className="w-4 h-4 text-slate-600" /></button>
            </div>

            <div className="text-center space-y-4 my-auto">
              <h2 className="text-2xl font-black text-blue-950">Verify OTP</h2>
              <p className="text-xs text-slate-500">
                We have sent a 6-digit code to <br />
                <span className="font-bold text-slate-800">+91 98765 43210</span>
              </p>

              {/* 6 Digit boxes matching Screen 6 [ 4 2 7 3 1 8 ] */}
              <div className="flex justify-center space-x-2 pt-2">
                {['4', '2', '7', '3', '1', '8'].map((d, i) => (
                  <div
                    key={i}
                    className="w-10 h-12 rounded-xl border-2 border-blue-600 bg-blue-50/50 flex items-center justify-center font-black text-lg text-blue-950"
                  >
                    {d}
                  </div>
                ))}
              </div>

              <p className="text-xs text-slate-400 font-medium">
                Resend OTP in <span className="text-blue-600 font-bold">00:24</span>
              </p>

              {/* Phone Graphic with message bubbles */}
              <div className="w-24 h-24 mx-auto rounded-3xl bg-blue-50 flex items-center justify-center text-blue-600 border border-blue-100 shadow-inner">
                <Smartphone className="w-10 h-10" />
              </div>
            </div>

            <button
              onClick={() => setActiveScreen(7)}
              className="w-full py-3.5 bg-blue-600 text-white font-extrabold text-sm rounded-xl shadow-md shadow-blue-500/25 flex items-center justify-center space-x-1"
            >
              <span>Verify & Continue</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        );

      // -------------------------------------------------------------
      // SCREEN 7: COMPLETE YOUR PROFILE
      // -------------------------------------------------------------
      case 7:
        return (
          <div className="h-full flex flex-col justify-between p-6 bg-white text-slate-800">
            <div className="flex items-center text-xs font-bold text-slate-400">
              <button onClick={() => setActiveScreen(6)} className="p-1"><ArrowLeft className="w-4 h-4 text-slate-600" /></button>
            </div>

            <div className="space-y-5 my-auto">
              <div className="text-center space-y-1">
                <h2 className="text-xl font-black text-blue-950">Complete Your Profile</h2>
                <p className="text-xs text-slate-500">Just a few details to personalize your experience.</p>
              </div>

              {/* Avatar circle with camera */}
              <div className="relative w-24 h-24 mx-auto">
                <div className="w-24 h-24 rounded-full bg-slate-100 border-2 border-slate-200 flex items-center justify-center overflow-hidden">
                  <Users className="w-10 h-10 text-slate-400" />
                </div>
                <div className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-md">
                  <Camera className="w-4 h-4" />
                </div>
              </div>

              {/* Inputs */}
              <div className="space-y-3">
                <div>
                  <label className="text-[11px] font-bold text-slate-500 block mb-1">Full Name</label>
                  <input
                    type="text"
                    defaultValue="Rahul Kumar"
                    className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm font-bold text-slate-800 bg-slate-50 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-slate-500 block mb-1">City</label>
                  <div className="relative">
                    <select
                      defaultValue="Ranchi, Jharkhand"
                      className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm font-bold text-slate-800 bg-slate-50 appearance-none focus:outline-none"
                    >
                      <option>Ranchi, Jharkhand</option>
                      <option>Delhi NCR</option>
                      <option>Mumbai</option>
                      <option>Bengaluru</option>
                    </select>
                    <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-3 pointer-events-none" />
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={() => setActiveScreen(8)}
              className="w-full py-3.5 bg-blue-600 text-white font-extrabold text-sm rounded-xl shadow-md shadow-blue-500/25"
            >
              Save & Continue
            </button>
          </div>
        );

      // -------------------------------------------------------------
      // SCREEN 8: CHOOSE YOUR MODE
      // -------------------------------------------------------------
      case 8:
        return (
          <div className="h-full flex flex-col justify-between p-6 bg-white text-slate-800">
            <div className="flex items-center text-xs font-bold text-slate-400">
              <button onClick={() => setActiveScreen(7)} className="p-1"><ArrowLeft className="w-4 h-4 text-slate-600" /></button>
            </div>

            <div className="space-y-4 my-auto">
              <div>
                <h2 className="text-xl font-black text-blue-950">How do you want to use KroRent?</h2>
                <p className="text-xs text-slate-500 mt-1">Select your primary role to customize your dashboard.</p>
              </div>

              {/* 3 selectable cards */}
              <div className="space-y-2.5">
                {[
                  { id: 'Customer', title: 'Customer', desc: 'Rent / Book Services', icon: UserCheck },
                  { id: 'Provider', title: 'Provider', desc: 'List Services & Earn', icon: Store },
                  { id: 'Both', title: 'Both', desc: 'Book and Earn', icon: Sparkles },
                ].map((item) => {
                  const Icon = item.icon;
                  const isSel = selectedMode === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setSelectedMode(item.id)}
                      className={`w-full p-4 rounded-2xl border-2 text-left flex items-center justify-between transition-all ${
                        isSel ? 'border-blue-600 bg-blue-50/60 shadow-xs' : 'border-slate-100 hover:border-slate-200'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                          isSel ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600'
                        }`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <div>
                          <h4 className="text-sm font-extrabold text-slate-900">{item.title}</h4>
                          <p className="text-xs text-slate-500">{item.desc}</p>
                        </div>
                      </div>
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                        isSel ? 'border-blue-600 bg-blue-600 text-white' : 'border-slate-300'
                      }`}>
                        {isSel && <Check className="w-3 h-3" />}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              onClick={() => setActiveScreen(selectedMode === 'Provider' ? 17 : 9)}
              className="w-full py-3.5 bg-blue-600 text-white font-extrabold text-sm rounded-xl shadow-md shadow-blue-500/25 flex items-center justify-center space-x-1"
            >
              <span>Continue to {selectedMode === 'Provider' ? 'Provider Dashboard' : 'Home'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        );

      // -------------------------------------------------------------
      // SCREEN 9: CUSTOMER HOME SCREEN
      // -------------------------------------------------------------
      case 9:
        return (
          <div className="h-full flex flex-col justify-between bg-slate-50 text-slate-800 overflow-y-auto">
            <div className="p-4 space-y-3">
              {/* Header: Location & Profile */}
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-1 text-xs font-bold text-slate-800">
                  <MapPin className="w-4 h-4 text-blue-600" />
                  <span>Ranchi, Jharkhand</span>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                </div>
                <div className="flex items-center space-x-2">
                  <button className="p-2 rounded-full bg-white border border-slate-200 text-slate-600">
                    <Bell className="w-4 h-4" />
                  </button>
                  <div className="w-8 h-8 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center text-xs">
                    R
                  </div>
                </div>
              </div>

              {/* Search Bar matching "Aaj aapko kya chahiye?" */}
              <div
                onClick={() => setActiveScreen(11)}
                className="flex items-center bg-white border border-slate-200 rounded-2xl px-3.5 py-2.5 text-xs text-slate-400 cursor-pointer shadow-xs"
              >
                <Search className="w-4 h-4 mr-2 text-slate-400" />
                <span className="font-medium text-slate-600">Aaj aapko kya chahiye?</span>
              </div>

              {/* Category Icons Row */}
              <div className="grid grid-cols-6 gap-1 pt-1">
                {[
                  { name: 'Vehicles', icon: Car, color: 'text-blue-600 bg-blue-50' },
                  { name: 'Home', icon: Home, color: 'text-sky-600 bg-sky-50' },
                  { name: 'Workers', icon: Briefcase, color: 'text-amber-600 bg-amber-50' },
                  { name: 'Drivers', icon: UserCheck, color: 'text-emerald-600 bg-emerald-50' },
                  { name: 'Hotels', icon: Building2, color: 'text-purple-600 bg-purple-50' },
                  { name: 'Other', icon: Grid, color: 'text-slate-600 bg-slate-100' },
                ].map((c, i) => {
                  const Icon = c.icon;
                  return (
                    <button
                      key={i}
                      onClick={() => setActiveScreen(10)}
                      className="flex flex-col items-center text-center space-y-1"
                    >
                      <div className={`w-10 h-10 rounded-2xl flex items-center justify-center ${c.color} shadow-xs`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] font-bold text-slate-700">{c.name}</span>
                    </button>
                  );
                })}
              </div>

              {/* Promo Banner "Trusted Services Near You" */}
              <div className="bg-gradient-to-r from-blue-600 to-sky-600 rounded-2xl p-4 text-white shadow-md shadow-blue-500/20 relative overflow-hidden">
                <div className="relative z-10 max-w-[65%]">
                  <h3 className="text-sm font-black leading-tight">Trusted Services Near You</h3>
                  <p className="text-[10px] text-blue-100 mt-0.5">Verified · Affordable · Hassle Free</p>
                  <button
                    onClick={() => setActiveScreen(11)}
                    className="mt-2.5 px-3 py-1.5 bg-white text-blue-700 rounded-xl font-extrabold text-[11px] shadow-xs inline-flex items-center space-x-1"
                  >
                    <span>Explore Now</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
                <div className="absolute right-2 -bottom-2 opacity-30 text-white">
                  <Car className="w-24 h-24" />
                </div>
              </div>

              {/* Popular Services Section */}
              <div className="pt-2">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-xs font-black text-slate-900">Popular Services</h4>
                  <button onClick={() => setActiveScreen(11)} className="text-[11px] font-bold text-blue-600">
                    See All →
                  </button>
                </div>

                {/* Popular card: Tempo Traveller */}
                <div
                  onClick={() => setActiveScreen(12)}
                  className="bg-white p-3 rounded-2xl border border-slate-200 flex items-center space-x-3 cursor-pointer hover:border-blue-400 transition-all shadow-xs"
                >
                  <img
                    src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=300&q=80"
                    alt="Tempo Traveller"
                    className="w-16 h-16 rounded-xl object-cover bg-slate-100"
                  />
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h5 className="text-xs font-extrabold text-slate-900">Tempo Traveller</h5>
                      <span className="text-xs font-black text-blue-600">₹1,800/day</span>
                    </div>
                    <div className="flex items-center space-x-2 text-[10px] text-slate-500 mt-1">
                      <span className="flex items-center text-amber-500 font-bold">★ 4.8 (120)</span>
                      <span>• 2 km</span>
                    </div>
                    <div className="flex items-center space-x-1 mt-1 text-[9px] font-semibold text-slate-600">
                      <span className="bg-slate-100 px-1.5 py-0.5 rounded">12 Seats</span>
                      <span className="bg-slate-100 px-1.5 py-0.5 rounded">AC</span>
                      <span className="bg-slate-100 px-1.5 py-0.5 rounded">Diesel</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Nav matching Screen 9 */}
            <div className="bg-white border-t border-slate-200 px-6 py-2.5 flex items-center justify-between text-slate-400">
              <button className="flex flex-col items-center text-blue-600">
                <Home className="w-5 h-5" />
                <span className="text-[10px] font-bold">Home</span>
              </button>
              <button onClick={() => setActiveScreen(16)} className="flex flex-col items-center hover:text-slate-700">
                <Calendar className="w-5 h-5" />
                <span className="text-[10px] font-semibold">Bookings</span>
              </button>
              <button onClick={() => setActiveScreen(18)} className="flex flex-col items-center">
                <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center -mt-3 shadow-md shadow-blue-500/30">
                  <Plus className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-semibold text-slate-600">Add</span>
              </button>
              <button className="flex flex-col items-center hover:text-slate-700">
                <MessageSquare className="w-5 h-5" />
                <span className="text-[10px] font-semibold">Messages</span>
              </button>
              <button onClick={() => setActiveScreen(23)} className="flex flex-col items-center hover:text-slate-700">
                <UserCheck className="w-5 h-5" />
                <span className="text-[10px] font-semibold">Profile</span>
              </button>
            </div>
          </div>
        );

      // -------------------------------------------------------------
      // SCREEN 10: SELECT CATEGORY
      // -------------------------------------------------------------
      case 10:
        return (
          <div className="h-full flex flex-col justify-between p-4 bg-slate-50 text-slate-800">
            <div className="flex items-center space-x-2 pb-3">
              <button onClick={() => setActiveScreen(9)} className="p-1"><ArrowLeft className="w-4 h-4 text-slate-700" /></button>
              <h2 className="text-base font-black text-blue-950">Select Category</h2>
            </div>

            <div className="space-y-2.5 my-auto">
              {[
                { name: 'Vehicles', icon: Car, color: 'text-blue-600 bg-blue-50' },
                { name: 'Home Items', icon: Home, color: 'text-sky-600 bg-sky-50' },
                { name: 'Workers', icon: Briefcase, color: 'text-amber-600 bg-amber-50' },
                { name: 'Drivers & Caretakers', icon: UserCheck, color: 'text-emerald-600 bg-emerald-50' },
                { name: 'Hotels & Flats', icon: Building2, color: 'text-purple-600 bg-purple-50' },
                { name: 'Other Services', icon: Grid, color: 'text-slate-600 bg-slate-100' },
              ].map((cat, i) => {
                const Icon = cat.icon;
                return (
                  <button
                    key={i}
                    onClick={() => setActiveScreen(11)}
                    className="w-full bg-white p-3.5 rounded-2xl border border-slate-200 flex items-center justify-between hover:border-blue-400 shadow-xs"
                  >
                    <div className="flex items-center space-x-3">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${cat.color}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-bold text-slate-900">{cat.name}</span>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-400" />
                  </button>
                );
              })}
            </div>

            <div className="text-center text-[11px] text-slate-400 pb-2">
              All categories backed by verified KroRent partner guarantee
            </div>
          </div>
        );

      // -------------------------------------------------------------
      // SCREEN 11: BROWSE & FILTER (Vehicles in Ranchi)
      // -------------------------------------------------------------
      case 11:
        return (
          <div className="h-full flex flex-col justify-between bg-slate-50 text-slate-800 overflow-y-auto">
            <div className="p-4 space-y-3">
              {/* Location & Search Header */}
              <div className="flex items-center justify-between">
                <button onClick={() => setActiveScreen(9)}><ArrowLeft className="w-4 h-4 text-slate-700" /></button>
                <div className="flex items-center space-x-1 text-xs font-bold text-slate-800">
                  <MapPin className="w-3.5 h-3.5 text-blue-600" />
                  <span>Ranchi, Jharkhand</span>
                </div>
                <Search className="w-4 h-4 text-slate-500" />
              </div>

              {/* Date Pill: 10 Mar - 12 Mar */}
              <div className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-white border border-slate-200 text-xs font-bold text-slate-700 shadow-xs">
                <Calendar className="w-3.5 h-3.5 text-blue-600" />
                <span>10 Mar - 12 Mar</span>
              </div>

              {/* Filter Pills: Price, Type, Brand, More */}
              <div className="flex space-x-1.5 overflow-x-auto pb-1 text-[11px] font-bold">
                <span className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-slate-700 flex items-center">
                  Price <ChevronDown className="w-3 h-3 ml-1" />
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-slate-700 flex items-center">
                  Type <ChevronDown className="w-3 h-3 ml-1" />
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-slate-700 flex items-center">
                  Brand <ChevronDown className="w-3 h-3 ml-1" />
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-slate-700 flex items-center">
                  More <ChevronDown className="w-3 h-3 ml-1" />
                </span>
              </div>

              <h3 className="text-xs font-black text-slate-900 pt-1">Vehicles</h3>

              {/* Listing Cards from Screen 11 */}
              <div className="space-y-2.5">
                {/* 1. Tempo Traveller */}
                <div
                  onClick={() => setActiveScreen(12)}
                  className="bg-white p-3 rounded-2xl border border-slate-200 flex items-center space-x-3 cursor-pointer hover:border-blue-400 transition-all shadow-xs"
                >
                  <img
                    src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=300&q=80"
                    alt="Tempo Traveller"
                    className="w-18 h-18 rounded-xl object-cover bg-slate-100 shrink-0"
                  />
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-extrabold text-slate-900">Tempo Traveller</h4>
                      <span className="text-xs font-black text-blue-600">₹1,800/day</span>
                    </div>
                    <p className="text-[10px] text-slate-500 mt-1 flex items-center space-x-2">
                      <span className="text-amber-500 font-bold">★ 4.8 (120)</span>
                      <span>• 2 km</span>
                    </p>
                    <div className="flex gap-1 mt-1 text-[9px] font-semibold text-slate-600">
                      <span className="bg-slate-100 px-1 rounded">12 Seats</span>
                      <span className="bg-slate-100 px-1 rounded">Diesel</span>
                    </div>
                  </div>
                </div>

                {/* 2. Truck (3 Ton) */}
                <div
                  onClick={() => setActiveScreen(12)}
                  className="bg-white p-3 rounded-2xl border border-slate-200 flex items-center space-x-3 cursor-pointer hover:border-blue-400 transition-all shadow-xs"
                >
                  <img
                    src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=300&q=80"
                    alt="Truck"
                    className="w-18 h-18 rounded-xl object-cover bg-slate-100 shrink-0"
                  />
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-extrabold text-slate-900">Truck (3 Ton)</h4>
                      <span className="text-xs font-black text-blue-600">₹2,200/day</span>
                    </div>
                    <p className="text-[10px] text-slate-500 mt-1 flex items-center space-x-2">
                      <span className="text-amber-500 font-bold">★ 4.7 (80)</span>
                      <span>• 3 km</span>
                    </p>
                    <div className="flex gap-1 mt-1 text-[9px] font-semibold text-slate-600">
                      <span className="bg-slate-100 px-1 rounded">3 Ton</span>
                      <span className="bg-slate-100 px-1 rounded">Diesel</span>
                    </div>
                  </div>
                </div>

                {/* 3. Bike */}
                <div
                  onClick={() => setActiveScreen(12)}
                  className="bg-white p-3 rounded-2xl border border-slate-200 flex items-center space-x-3 cursor-pointer hover:border-blue-400 transition-all shadow-xs"
                >
                  <img
                    src="https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=300&q=80"
                    alt="Bike"
                    className="w-18 h-18 rounded-xl object-cover bg-slate-100 shrink-0"
                  />
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-extrabold text-slate-900">Bike</h4>
                      <span className="text-xs font-black text-blue-600">₹500/day</span>
                    </div>
                    <p className="text-[10px] text-slate-500 mt-1 flex items-center space-x-2">
                      <span className="text-amber-500 font-bold">★ 4.6 (65)</span>
                      <span>• 4 km</span>
                    </p>
                    <div className="flex gap-1 mt-1 text-[9px] font-semibold text-slate-600">
                      <span className="bg-slate-100 px-1 rounded">125 cc</span>
                      <span className="bg-slate-100 px-1 rounded">Petrol</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-3 bg-white border-t border-slate-200 text-center">
              <span className="text-[11px] font-bold text-blue-600">Showing 3 verified options in Ranchi</span>
            </div>
          </div>
        );

      // -------------------------------------------------------------
      // SCREEN 12: VIEW DETAILS (Tempo Traveller)
      // -------------------------------------------------------------
      case 12:
        return (
          <div className="h-full flex flex-col justify-between bg-white text-slate-800 overflow-y-auto">
            <div>
              {/* Photo & Navigation Overlay */}
              <div className="relative h-48 bg-slate-100">
                <img
                  src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=600&q=80"
                  alt="Tempo Traveller"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                  <button onClick={() => setActiveScreen(11)} className="w-8 h-8 rounded-full bg-white/80 backdrop-blur-md flex items-center justify-center">
                    <ArrowLeft className="w-4 h-4 text-slate-800" />
                  </button>
                  <div className="flex space-x-2">
                    <button className="w-8 h-8 rounded-full bg-white/80 backdrop-blur-md flex items-center justify-center">
                      <Share2 className="w-4 h-4 text-slate-800" />
                    </button>
                    <button className="w-8 h-8 rounded-full bg-white/80 backdrop-blur-md flex items-center justify-center">
                      <Heart className="w-4 h-4 text-red-500" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-4 space-y-3">
                <div className="flex items-start justify-between">
                  <div>
                    <h2 className="text-base font-black text-blue-950">Tempo Traveller</h2>
                    <p className="text-xs font-bold text-amber-500 flex items-center mt-0.5">
                      ★ 4.8 <span className="text-slate-400 font-normal ml-1">(120 reviews)</span>
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-base font-black text-blue-600">₹1,800</span>
                    <span className="text-[10px] text-slate-400 block font-bold">/day</span>
                  </div>
                </div>

                {/* 4 Badges matching Screen 12: 12 Seats, Diesel, Manual, AC */}
                <div className="grid grid-cols-4 gap-1.5 py-2">
                  <div className="bg-slate-50 p-2 rounded-xl text-center border border-slate-100">
                    <span className="text-[10px] font-bold text-slate-700 block">💺 12 Seats</span>
                  </div>
                  <div className="bg-slate-50 p-2 rounded-xl text-center border border-slate-100">
                    <span className="text-[10px] font-bold text-slate-700 block">⛽ Diesel</span>
                  </div>
                  <div className="bg-slate-50 p-2 rounded-xl text-center border border-slate-100">
                    <span className="text-[10px] font-bold text-slate-700 block">⚙️ Manual</span>
                  </div>
                  <div className="bg-slate-50 p-2 rounded-xl text-center border border-slate-100">
                    <span className="text-[10px] font-bold text-slate-700 block">❄️ AC</span>
                  </div>
                </div>

                {/* Provider Card: Amit Kumar */}
                <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200 flex items-center justify-between">
                  <div className="flex items-center space-x-2.5">
                    <div className="w-10 h-10 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center text-xs">
                      AK
                    </div>
                    <div>
                      <h4 className="text-xs font-extrabold text-slate-900">Amit Kumar</h4>
                      <p className="text-[10px] text-slate-500">★ 4.9 • 200+ trips</p>
                    </div>
                  </div>
                  <button className="px-3 py-1 bg-white border border-slate-200 rounded-lg text-xs font-bold text-blue-600">
                    Contact
                  </button>
                </div>

                {/* Location */}
                <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200 flex items-center justify-between text-xs">
                  <div className="flex items-center space-x-1.5">
                    <MapPin className="w-4 h-4 text-blue-600" />
                    <div>
                      <span className="font-bold text-slate-800">Ranchi, Jharkhand</span>
                      <p className="text-[10px] text-slate-400">2 km from your location</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-blue-600 hover:underline">View on Map</span>
                </div>
              </div>
            </div>

            {/* Bottom Sticky Action Bar */}
            <div className="p-4 bg-white border-t border-slate-100 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-slate-400 block font-bold">Total (2 Days)</span>
                <span className="text-base font-black text-blue-950">₹3,600</span>
              </div>
              <button
                onClick={() => setActiveScreen(13)}
                className="px-6 py-3 bg-blue-600 text-white font-extrabold text-xs rounded-xl shadow-md shadow-blue-500/25 flex items-center space-x-1"
              >
                <span>Book Now</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        );

      // -------------------------------------------------------------
      // SCREEN 13: BOOKING DETAILS
      // -------------------------------------------------------------
      case 13:
        return (
          <div className="h-full flex flex-col justify-between bg-slate-50 text-slate-800 overflow-y-auto">
            <div className="p-4 space-y-3">
              <div className="flex items-center space-x-2 pb-1">
                <button onClick={() => setActiveScreen(12)}><ArrowLeft className="w-4 h-4 text-slate-700" /></button>
                <h2 className="text-base font-black text-blue-950">Booking Details</h2>
              </div>

              {/* Item Card */}
              <div className="bg-white p-3 rounded-2xl border border-slate-200 flex items-center space-x-3 shadow-xs">
                <img
                  src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=200&q=80"
                  alt=""
                  className="w-14 h-14 rounded-xl object-cover bg-slate-100"
                />
                <div>
                  <h4 className="text-xs font-extrabold text-slate-900">Tempo Traveller</h4>
                  <span className="text-xs font-black text-blue-600">₹1,800/day</span>
                </div>
              </div>

              {/* Select Date & Time matching Screen 13 */}
              <div className="bg-white p-3.5 rounded-2xl border border-slate-200 space-y-2 shadow-xs">
                <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">Select Date & Time</span>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="bg-slate-50 p-2 rounded-xl border border-slate-100">
                    <span className="text-[10px] text-slate-400 block font-semibold">Pickup Date</span>
                    <span className="font-extrabold text-slate-800">10 Mar 2024</span>
                    <span className="text-[10px] text-slate-500 block">10:00 AM</span>
                  </div>
                  <div className="bg-slate-50 p-2 rounded-xl border border-slate-100">
                    <span className="text-[10px] text-slate-400 block font-semibold">Drop Date</span>
                    <span className="font-extrabold text-slate-800">12 Mar 2024</span>
                    <span className="text-[10px] text-slate-500 block">10:00 AM</span>
                  </div>
                </div>
              </div>

              {/* Pickup Location card */}
              <div className="bg-white p-3.5 rounded-2xl border border-slate-200 flex items-center justify-between text-xs shadow-xs">
                <div>
                  <span className="text-[10px] text-slate-400 font-semibold block">Pickup Location</span>
                  <span className="font-bold text-slate-800">Ranchi, Jharkhand</span>
                </div>
                <button className="text-xs font-bold text-blue-600">Change</button>
              </div>

              {/* Add-ons (Optional) */}
              <div className="bg-white p-3.5 rounded-2xl border border-slate-200 space-y-2 shadow-xs">
                <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">Add-ons (Optional)</span>
                <label className="flex items-center justify-between text-xs cursor-pointer">
                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={driverAddon}
                      onChange={(e) => setDriverAddon(e.target.checked)}
                      className="rounded text-blue-600"
                    />
                    <span className="font-semibold text-slate-800">Driver</span>
                  </div>
                  <span className="text-slate-500 font-bold">₹500/day</span>
                </label>
                <label className="flex items-center justify-between text-xs cursor-pointer">
                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={gpsAddon}
                      onChange={(e) => setGpsAddon(e.target.checked)}
                      className="rounded text-blue-600"
                    />
                    <span className="font-semibold text-slate-800">GPS Navigation</span>
                  </div>
                  <span className="text-slate-500 font-bold">₹100/day</span>
                </label>
              </div>

              {/* Total Amount matching Screen 13: ₹3,900 */}
              <div className="flex items-center justify-between pt-1">
                <div>
                  <span className="text-[10px] text-slate-400 font-bold block">Total Amount</span>
                  <span className="text-lg font-black text-blue-950">₹3,900</span>
                </div>
                <button className="text-[11px] font-bold text-blue-600 underline">View Price Breakdown</button>
              </div>
            </div>

            <div className="p-4 bg-white border-t border-slate-200">
              <button
                onClick={() => setActiveScreen(14)}
                className="w-full py-3.5 bg-blue-600 text-white font-extrabold text-xs rounded-xl shadow-md shadow-blue-500/25 flex items-center justify-center space-x-1"
              >
                <span>Proceed to Payment</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        );

      // -------------------------------------------------------------
      // SCREEN 14: PAYMENT
      // -------------------------------------------------------------
      case 14:
        return (
          <div className="h-full flex flex-col justify-between bg-white text-slate-800 p-4">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <button onClick={() => setActiveScreen(13)}><ArrowLeft className="w-4 h-4 text-slate-700" /></button>
                <h2 className="text-base font-black text-blue-950">Payment</h2>
              </div>

              {/* Total Amount Card */}
              <div className="bg-blue-50/70 p-4 rounded-2xl border border-blue-100 flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-bold text-blue-600 uppercase tracking-wider block">Total Payable</span>
                  <span className="text-2xl font-black text-blue-950">₹3,900</span>
                </div>
                <span className="text-xs font-bold bg-white text-blue-700 px-2.5 py-1 rounded-full border border-blue-200">
                  2 Days Booking
                </span>
              </div>

              {/* Payment Method Radio Options */}
              <div className="space-y-2">
                <span className="text-xs font-bold text-slate-700 block">Select Payment Method</span>
                {[
                  { id: 'UPI', title: 'UPI (GPay, PhonePe, Paytm)', icon: '⚡' },
                  { id: 'Card', title: 'Credit / Debit Card', icon: '💳' },
                  { id: 'NetBanking', title: 'Net Banking', icon: '🏦' },
                  { id: 'Wallet', title: 'Wallet (Amazon Pay, etc.)', icon: '👛' },
                ].map((pm) => (
                  <label
                    key={pm.id}
                    onClick={() => setPaymentMethod(pm.id)}
                    className={`flex items-center justify-between p-3 rounded-xl border text-xs cursor-pointer transition-all ${
                      paymentMethod === pm.id ? 'border-blue-600 bg-blue-50/40 font-bold' : 'border-slate-200'
                    }`}
                  >
                    <div className="flex items-center space-x-2.5">
                      <span>{pm.icon}</span>
                      <span className="text-slate-800">{pm.title}</span>
                    </div>
                    <input
                      type="radio"
                      name="payMethod"
                      checked={paymentMethod === pm.id}
                      onChange={() => setPaymentMethod(pm.id)}
                      className="text-blue-600"
                    />
                  </label>
                ))}
              </div>

              {/* Free Trial Banner matching Screen 14 */}
              <div className="bg-amber-50/80 p-3 rounded-2xl border border-amber-200 text-xs">
                <label className="flex items-start space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={applyFreeTrial}
                    onChange={(e) => setApplyFreeTrial(e.target.checked)}
                    className="mt-0.5 rounded text-amber-600"
                  />
                  <div>
                    <span className="font-extrabold text-amber-900 block">Apply Free Trial (if eligible)</span>
                    <span className="text-[10px] text-amber-700">Platform fee ₹0 for your first 4 bookings</span>
                  </div>
                </label>
              </div>

              {/* Secure Payment Notice */}
              <div className="flex items-center space-x-2 text-[10px] text-slate-500 pt-1">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Your payment information is encrypted and secure with us.</span>
              </div>
            </div>

            <button
              onClick={() => setActiveScreen(16)}
              className="w-full py-3.5 bg-blue-600 text-white font-extrabold text-xs rounded-xl shadow-md shadow-blue-500/25"
            >
              Pay ₹3,900
            </button>
          </div>
        );

      // -------------------------------------------------------------
      // SCREEN 16: TRACK BOOKING (My Booking)
      // -------------------------------------------------------------
      case 16:
        return (
          <div className="h-full flex flex-col justify-between bg-white text-slate-800 p-4">
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <button onClick={() => setActiveScreen(9)}><ArrowLeft className="w-4 h-4 text-slate-700" /></button>
                <h2 className="text-base font-black text-blue-950">My Booking</h2>
              </div>

              {/* Tabs: Upcoming, Completed, Cancelled */}
              <div className="flex bg-slate-100 p-1 rounded-xl text-xs font-bold">
                {['Upcoming', 'Completed', 'Cancelled'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setTrackingTab(tab)}
                    className={`flex-1 py-1.5 rounded-lg transition-all ${
                      trackingTab === tab ? 'bg-white text-blue-600 shadow-xs' : 'text-slate-500'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              {/* Listing Card with Confirmed badge */}
              <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <img
                    src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=200&q=80"
                    alt=""
                    className="w-12 h-12 rounded-xl object-cover"
                  />
                  <div>
                    <h4 className="text-xs font-black text-slate-900">Tempo Traveller</h4>
                    <p className="text-[10px] text-slate-500">10 Mar - 12 Mar 2024</p>
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-100 text-emerald-700">
                  Confirmed
                </span>
              </div>

              {/* Vertical Tracking Stepper matching Screen 16 */}
              <div className="py-2 px-3 space-y-4 border-l-2 border-emerald-500 ml-4 relative">
                <div className="relative pl-3">
                  <span className="absolute -left-5 top-0 w-4 h-4 rounded-full bg-emerald-500 text-white flex items-center justify-center text-[10px]">✓</span>
                  <h5 className="text-xs font-bold text-slate-900">Booking Confirmed</h5>
                  <p className="text-[10px] text-slate-400">Today, 9:00 AM</p>
                </div>
                <div className="relative pl-3">
                  <span className="absolute -left-5 top-0 w-4 h-4 rounded-full bg-emerald-500 text-white flex items-center justify-center text-[10px]">✓</span>
                  <h5 className="text-xs font-bold text-slate-900">Provider Assigned</h5>
                  <p className="text-[10px] text-slate-400">Today, 10:00 AM</p>
                </div>
                <div className="relative pl-3">
                  <span className="absolute -left-5 top-0 w-4 h-4 rounded-full bg-emerald-500 text-white flex items-center justify-center text-[10px]">✓</span>
                  <h5 className="text-xs font-bold text-slate-900">Trip Ongoing</h5>
                  <p className="text-[10px] text-slate-400">10 Mar, 10:00 AM</p>
                </div>
                <div className="relative pl-3">
                  <span className="absolute -left-5 top-0 w-4 h-4 rounded-full bg-slate-300 text-white flex items-center justify-center text-[10px]">○</span>
                  <h5 className="text-xs font-bold text-slate-400">Trip Completed</h5>
                  <p className="text-[10px] text-slate-400">12 Mar, 12:00 PM</p>
                </div>
              </div>
            </div>

            {/* Action buttons row matching Screen 16 */}
            <div className="grid grid-cols-2 gap-2 pt-3 border-t border-slate-100">
              <button className="py-2.5 bg-slate-100 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-200">
                Contact Provider
              </button>
              <button
                onClick={() => setActiveScreen(12)}
                className="py-2.5 bg-blue-600 rounded-xl text-xs font-bold text-white shadow-xs"
              >
                View Details
              </button>
            </div>
          </div>
        );

      // -------------------------------------------------------------
      // SCREEN 17: PROVIDER DASHBOARD
      // -------------------------------------------------------------
      case 17:
        return (
          <div className="h-full flex flex-col justify-between bg-slate-50 text-slate-800 overflow-y-auto">
            <div className="p-4 space-y-3">
              {/* Header */}
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center text-xs">
                    RK
                  </div>
                  <div>
                    <h3 className="text-xs font-black text-blue-950">KroRent</h3>
                    <p className="text-[10px] text-slate-500">Provider Dashboard</p>
                  </div>
                </div>
                <Bell className="w-4 h-4 text-slate-600" />
              </div>

              {/* Total Earnings Card matching Screen 17: ₹28,450 (+12% this month) */}
              <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Total Earnings</span>
                  <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                    + 12% this month
                  </span>
                </div>
                <div className="text-2xl font-black text-blue-950">₹28,450</div>

                {/* Mini Bar Chart Graphic */}
                <div className="flex items-end space-x-2 pt-2 h-14">
                  {[35, 60, 45, 80, 65, 95, 75].map((h, i) => (
                    <div key={i} className="flex-1 bg-emerald-100 rounded-t flex items-end">
                      <div
                        style={{ height: `${h}%` }}
                        className="w-full bg-emerald-500 rounded-t transition-all"
                      ></div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 3 Metric cards matching Screen 17: 12 Listings, 8 Bookings, 4.8 Rating */}
              <div className="grid grid-cols-3 gap-2">
                <div
                  onClick={() => setActiveScreen(20)}
                  className="bg-white p-3 rounded-2xl border border-slate-200 text-center cursor-pointer shadow-xs"
                >
                  <span className="text-lg font-black text-blue-950 block">12</span>
                  <span className="text-[10px] font-bold text-slate-500">Listings</span>
                </div>
                <div
                  onClick={() => setActiveScreen(21)}
                  className="bg-white p-3 rounded-2xl border border-slate-200 text-center cursor-pointer shadow-xs"
                >
                  <span className="text-lg font-black text-blue-950 block">8</span>
                  <span className="text-[10px] font-bold text-slate-500">Bookings</span>
                </div>
                <div className="bg-white p-3 rounded-2xl border border-slate-200 text-center shadow-xs">
                  <span className="text-lg font-black text-blue-950 block">4.8</span>
                  <span className="text-[10px] font-bold text-slate-500">Rating</span>
                </div>
              </div>

              {/* Quick Action: Add Listing */}
              <button
                onClick={() => setActiveScreen(18)}
                className="w-full py-3 bg-blue-600 text-white font-extrabold text-xs rounded-xl shadow-md shadow-blue-500/25 flex items-center justify-center space-x-1"
              >
                <Plus className="w-4 h-4" />
                <span>Add New Listing</span>
              </button>
            </div>

            {/* Bottom Nav matching Screen 17 */}
            <div className="bg-white border-t border-slate-200 px-6 py-2.5 flex items-center justify-between text-slate-400">
              <button className="flex flex-col items-center text-blue-600">
                <Home className="w-5 h-5" />
                <span className="text-[10px] font-bold">Home</span>
              </button>
              <button onClick={() => setActiveScreen(21)} className="flex flex-col items-center hover:text-slate-700">
                <Calendar className="w-5 h-5" />
                <span className="text-[10px] font-semibold">Bookings</span>
              </button>
              <button onClick={() => setActiveScreen(18)} className="flex flex-col items-center">
                <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center -mt-3 shadow-md shadow-blue-500/30">
                  <Plus className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-semibold text-slate-600">Add</span>
              </button>
              <button onClick={() => setActiveScreen(22)} className="flex flex-col items-center hover:text-slate-700">
                <Wallet className="w-5 h-5" />
                <span className="text-[10px] font-semibold">Earnings</span>
              </button>
              <button onClick={() => setActiveScreen(23)} className="flex flex-col items-center hover:text-slate-700">
                <UserCheck className="w-5 h-5" />
                <span className="text-[10px] font-semibold">Profile</span>
              </button>
            </div>
          </div>
        );

      // -------------------------------------------------------------
      // SCREEN 18: ADD LISTING (Select Service)
      // -------------------------------------------------------------
      case 18:
        return (
          <div className="h-full flex flex-col justify-between p-4 bg-slate-50 text-slate-800">
            <div className="flex items-center space-x-2 pb-2">
              <button onClick={() => setActiveScreen(17)}><ArrowLeft className="w-4 h-4 text-slate-700" /></button>
              <h2 className="text-base font-black text-blue-950">Add Your Service</h2>
            </div>

            <div className="space-y-2.5 my-auto">
              {[
                { name: 'Vehicle', icon: Car, color: 'text-blue-600 bg-blue-50' },
                { name: 'Home Item', icon: Home, color: 'text-sky-600 bg-sky-50' },
                { name: 'Worker', icon: Briefcase, color: 'text-amber-600 bg-amber-50' },
                { name: 'Hotel / Flat', icon: Building2, color: 'text-purple-600 bg-purple-50' },
                { name: 'Other Service', icon: Grid, color: 'text-slate-600 bg-slate-100' },
              ].map((item, i) => {
                const Icon = item.icon;
                return (
                  <button
                    key={i}
                    onClick={() => setActiveScreen(19)}
                    className="w-full bg-white p-3.5 rounded-2xl border border-slate-200 flex items-center justify-between hover:border-blue-400 shadow-xs"
                  >
                    <div className="flex items-center space-x-3">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${item.color}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-bold text-slate-900">{item.name}</span>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-400" />
                  </button>
                );
              })}
            </div>

            <div className="text-center text-[11px] text-slate-400">
              KroRent allows listing across all rental categories
            </div>
          </div>
        );

      // -------------------------------------------------------------
      // SCREEN 19: CREATE LISTING (Add Vehicle)
      // -------------------------------------------------------------
      case 19:
        return (
          <div className="h-full flex flex-col justify-between bg-white text-slate-800 p-4 overflow-y-auto">
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <button onClick={() => setActiveScreen(18)}><ArrowLeft className="w-4 h-4 text-slate-700" /></button>
                <h2 className="text-base font-black text-blue-950">Add Vehicle</h2>
              </div>

              {/* Upload 3+ photos box */}
              <div className="border-2 border-dashed border-blue-200 bg-blue-50/40 rounded-2xl p-4 text-center cursor-pointer">
                <Upload className="w-6 h-6 text-blue-600 mx-auto mb-1" />
                <span className="text-xs font-bold text-blue-700 block">Upload 3+ photos</span>
                <span className="text-[10px] text-slate-400">Clear pictures of exterior and interior</span>
              </div>

              {/* Fields from Screen 19 */}
              <div className="space-y-2.5">
                <div>
                  <label className="text-[11px] font-bold text-slate-500 block mb-1">Brand</label>
                  <select defaultValue="Force Motors" className="w-full border border-slate-200 rounded-xl p-2.5 text-xs font-bold bg-slate-50">
                    <option>Force Motors</option>
                    <option>Tata Motors</option>
                    <option>Hyundai</option>
                  </select>
                </div>

                <div>
                  <label className="text-[11px] font-bold text-slate-500 block mb-1">Model</label>
                  <select defaultValue="Tempo Traveller" className="w-full border border-slate-200 rounded-xl p-2.5 text-xs font-bold bg-slate-50">
                    <option>Tempo Traveller</option>
                    <option>407 Truck</option>
                    <option>Creta</option>
                  </select>
                </div>

                <div>
                  <label className="text-[11px] font-bold text-slate-500 block mb-1">Year</label>
                  <select defaultValue="2023" className="w-full border border-slate-200 rounded-xl p-2.5 text-xs font-bold bg-slate-50">
                    <option>2024</option>
                    <option>2023</option>
                    <option>2022</option>
                  </select>
                </div>

                <div>
                  <label className="text-[11px] font-bold text-slate-500 block mb-1">Price per day</label>
                  <input
                    type="text"
                    defaultValue="₹ 1,800"
                    className="w-full border border-slate-200 rounded-xl p-2.5 text-xs font-black text-blue-600 bg-slate-50"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-bold text-slate-500 block mb-1">Location</label>
                  <input
                    type="text"
                    defaultValue="Ranchi, Jharkhand"
                    className="w-full border border-slate-200 rounded-xl p-2.5 text-xs font-bold text-slate-800 bg-slate-50"
                  />
                </div>
              </div>
            </div>

            <button
              onClick={() => setActiveScreen(20)}
              className="w-full py-3.5 bg-blue-600 text-white font-extrabold text-xs rounded-xl shadow-md shadow-blue-500/25 mt-3"
            >
              Save & Continue
            </button>
          </div>
        );

      // -------------------------------------------------------------
      // SCREEN 20: LISTING PREVIEW
      // -------------------------------------------------------------
      case 20:
        return (
          <div className="h-full flex flex-col justify-between bg-white text-slate-800 p-4">
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <button onClick={() => setActiveScreen(19)}><ArrowLeft className="w-4 h-4 text-slate-700" /></button>
                <h2 className="text-base font-black text-blue-950">Preview Listing</h2>
              </div>

              {/* Photo Preview */}
              <div className="h-44 rounded-2xl overflow-hidden bg-slate-100 border border-slate-200">
                <img
                  src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=600&q=80"
                  alt="Tempo Traveller"
                  className="w-full h-full object-cover"
                />
              </div>

              <div>
                <h3 className="text-base font-black text-blue-950">Tempo Traveller</h3>
                <p className="text-xs font-black text-blue-600 mt-0.5">₹1,800/day</p>
              </div>

              {/* Badges row */}
              <div className="flex flex-wrap gap-1.5 text-[10px] font-semibold text-slate-700">
                <span className="bg-slate-100 px-2 py-0.5 rounded-lg">12 Seats</span>
                <span className="bg-slate-100 px-2 py-0.5 rounded-lg">Diesel</span>
                <span className="bg-slate-100 px-2 py-0.5 rounded-lg">Manual</span>
                <span className="bg-slate-100 px-2 py-0.5 rounded-lg">AC</span>
              </div>
            </div>

            <div className="space-y-2 pt-3">
              <button
                onClick={() => setActiveScreen(19)}
                className="w-full py-2.5 bg-slate-100 text-slate-700 font-bold text-xs rounded-xl hover:bg-slate-200"
              >
                Edit
              </button>
              <button
                onClick={() => setActiveScreen(21)}
                className="w-full py-3.5 bg-blue-600 text-white font-extrabold text-xs rounded-xl shadow-md shadow-blue-500/25"
              >
                Submit for Review
              </button>
            </div>
          </div>
        );

      // -------------------------------------------------------------
      // SCREEN 21: MANAGE BOOKINGS (My Bookings)
      // -------------------------------------------------------------
      case 21:
        return (
          <div className="h-full flex flex-col justify-between bg-slate-50 text-slate-800 p-4 overflow-y-auto">
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <button onClick={() => setActiveScreen(17)}><ArrowLeft className="w-4 h-4 text-slate-700" /></button>
                <h2 className="text-base font-black text-blue-950">My Bookings</h2>
              </div>

              {/* Status Tabs: All, Pending, Confirmed, Completed */}
              <div className="flex bg-slate-200/80 p-1 rounded-xl text-[11px] font-bold">
                {['All', 'Pending', 'Confirmed', 'Completed'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setProviderBookingTab(tab)}
                    className={`flex-1 py-1.5 rounded-lg transition-all ${
                      providerBookingTab === tab ? 'bg-white text-blue-600 shadow-xs' : 'text-slate-600'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              {/* Booking Cards matching Screen 21 */}
              <div className="space-y-2.5">
                {/* Booking 1: Tempo Traveller */}
                <div className="bg-white p-3.5 rounded-2xl border border-slate-200 shadow-xs space-y-2.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2.5">
                      <img
                        src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=200&q=80"
                        alt=""
                        className="w-12 h-12 rounded-xl object-cover"
                      />
                      <div>
                        <h4 className="text-xs font-black text-slate-900">Tempo Traveller</h4>
                        <p className="text-[10px] text-slate-400">10 Mar - 12 Mar 2024</p>
                        <p className="text-[10px] text-slate-600 font-semibold">Rahul Kumar</p>
                      </div>
                    </div>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
                      acceptedBookings['tempo'] ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                    }`}>
                      {acceptedBookings['tempo'] ? 'Confirmed' : 'Pending'}
                    </span>
                  </div>

                  <div className="flex space-x-2 pt-1 border-t border-slate-100">
                    <button
                      onClick={() => setActiveScreen(16)}
                      className="flex-1 py-1.5 bg-slate-100 rounded-lg text-[11px] font-bold text-slate-700"
                    >
                      View Details
                    </button>
                    {!acceptedBookings['tempo'] && (
                      <button
                        onClick={() => setAcceptedBookings({ ...acceptedBookings, tempo: true })}
                        className="flex-1 py-1.5 bg-blue-600 rounded-lg text-[11px] font-bold text-white shadow-xs"
                      >
                        Accept
                      </button>
                    )}
                  </div>
                </div>

                {/* Booking 2: Bike */}
                <div className="bg-white p-3.5 rounded-2xl border border-slate-200 shadow-xs space-y-2.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2.5">
                      <img
                        src="https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=200&q=80"
                        alt=""
                        className="w-12 h-12 rounded-xl object-cover"
                      />
                      <div>
                        <h4 className="text-xs font-black text-slate-900">Bike</h4>
                        <p className="text-[10px] text-slate-400">08 Mar - 9 Mar 2024</p>
                        <p className="text-[10px] text-slate-600 font-semibold">Sanjay Verma</p>
                      </div>
                    </div>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-100 text-emerald-700">
                      Confirmed
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-2 text-center">
              <span className="text-[11px] font-bold text-blue-600">2 active requests</span>
            </div>
          </div>
        );

      // -------------------------------------------------------------
      // SCREEN 22: EARNINGS
      // -------------------------------------------------------------
      case 22:
        return (
          <div className="h-full flex flex-col justify-between bg-white text-slate-800 p-4 overflow-y-auto">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <button onClick={() => setActiveScreen(17)}><ArrowLeft className="w-4 h-4 text-slate-700" /></button>
                  <h2 className="text-base font-black text-blue-950">Earnings</h2>
                </div>
                <div className="text-xs font-bold text-slate-600 flex items-center">
                  This Month <ChevronDown className="w-3.5 h-3.5 ml-1 text-slate-400" />
                </div>
              </div>

              {/* Total Earnings ₹28,450 matching Screen 22 */}
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Total Earnings</span>
                <span className="text-2xl font-black text-blue-950">₹28,450</span>

                {/* Bar Chart Visualization */}
                <div className="flex items-end space-x-1.5 pt-4 h-20">
                  {[40, 70, 50, 90, 60, 85, 95, 75, 80, 100, 65, 85].map((h, i) => (
                    <div key={i} className="flex-1 bg-emerald-100 rounded-t flex items-end">
                      <div
                        style={{ height: `${h}%` }}
                        className="w-full bg-emerald-500 rounded-t"
                      ></div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Transactions List */}
              <div className="space-y-2 pt-1">
                <span className="text-xs font-bold text-slate-700 block">Recent Transactions</span>

                <div className="bg-slate-50 p-2.5 rounded-xl flex items-center justify-between text-xs">
                  <div>
                    <h5 className="font-extrabold text-slate-900">Tempo Traveller</h5>
                    <p className="text-[10px] text-slate-400">10 Mar - 12 Mar • Rahul Kumar</p>
                  </div>
                  <span className="font-black text-emerald-600">+₹2,800</span>
                </div>

                <div className="bg-slate-50 p-2.5 rounded-xl flex items-center justify-between text-xs">
                  <div>
                    <h5 className="font-extrabold text-slate-900">Bike</h5>
                    <p className="text-[10px] text-slate-400">08 Mar • Sanjay Verma</p>
                  </div>
                  <span className="font-black text-emerald-600">+₹1,000</span>
                </div>

                <div className="bg-slate-50 p-2.5 rounded-xl flex items-center justify-between text-xs">
                  <div>
                    <h5 className="font-extrabold text-slate-900">Home Item</h5>
                    <p className="text-[10px] text-slate-400">05 Mar - 07 Mar • Priya Sharma</p>
                  </div>
                  <span className="font-black text-emerald-600">+₹2,200</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => navigate('/provider/payouts')}
              className="w-full py-3 bg-blue-600 text-white font-extrabold text-xs rounded-xl shadow-md shadow-blue-500/25"
            >
              Request Payout
            </button>
          </div>
        );

      // -------------------------------------------------------------
      // SCREEN 23: PROFILE & SETTINGS
      // -------------------------------------------------------------
      case 23:
        return (
          <div className="h-full flex flex-col justify-between bg-white text-slate-800 p-4">
            <div className="space-y-4">
              {/* Header with avatar & Rahul Kumar Provider badge */}
              <div className="flex items-center space-x-3 pt-2">
                <div className="w-12 h-12 rounded-full bg-blue-600 text-white font-black flex items-center justify-center text-sm shadow-md shadow-blue-500/20">
                  RK
                </div>
                <div>
                  <h3 className="text-sm font-black text-blue-950">Rahul Kumar</h3>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-blue-50 text-blue-700">
                    Provider
                  </span>
                </div>
              </div>

              {/* Menu list matching Screen 23 */}
              <div className="space-y-1.5 pt-2">
                {[
                  { name: 'My Listings', icon: Layers, action: () => setActiveScreen(20) },
                  { name: 'My Bookings', icon: Calendar, action: () => setActiveScreen(21) },
                  { name: 'Earnings & Payouts', icon: Wallet, action: () => setActiveScreen(22) },
                  { name: 'Reviews', icon: Star, action: () => {} },
                  { name: 'Settings', icon: Settings, action: () => {} },
                  { name: 'Help & Support', icon: HelpCircle, action: () => {} },
                ].map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={i}
                      onClick={item.action}
                      className="w-full p-3 rounded-xl border border-slate-100 flex items-center justify-between text-xs font-bold text-slate-800 hover:bg-slate-50 transition-colors"
                    >
                      <div className="flex items-center space-x-3">
                        <Icon className="w-4 h-4 text-slate-500" />
                        <span>{item.name}</span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-400" />
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100 text-center">
              <button
                onClick={() => setActiveScreen(1)}
                className="text-xs font-bold text-red-600 hover:underline"
              >
                Log Out / Reset Storyboard
              </button>
            </div>
          </div>
        );

      default:
        return <div>Screen not found</div>;
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white flex flex-col font-sans">
      {/* Top Banner Navigation */}
      <header className="bg-slate-950/80 backdrop-blur-md border-b border-slate-800 px-4 sm:px-8 py-3.5 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center space-x-3">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-9 h-9 rounded-xl bg-blue-600 text-white font-black text-lg flex items-center justify-center shadow-lg shadow-blue-500/20">
                K
              </div>
              <span className="text-xl font-black text-white">
                Kro<span className="text-blue-400">Rent</span>
              </span>
            </Link>
            <span className="text-xs px-2.5 py-1 rounded-full bg-blue-500/20 text-blue-400 font-extrabold border border-blue-500/30">
              Interactive Storyboard (23 Screens)
            </span>
          </div>

          {/* Mode Switcher */}
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setViewMode('simulator')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                viewMode === 'simulator'
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              📱 Interactive Simulator
            </button>
            <button
              onClick={() => setViewMode('grid')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                viewMode === 'grid'
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              🖼️ 23-Screen Grid View
            </button>
            <Link
              to="/admin/login"
              className="px-3.5 py-1.5 rounded-xl text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40 hover:bg-amber-500/30 transition-all flex items-center space-x-1"
            >
              <Shield className="w-3.5 h-3.5" />
              <span>Admin Portal</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Ribbon Screen Selector Pills */}
      <div className="bg-slate-950 border-b border-slate-800 px-4 py-2.5 overflow-x-auto">
        <div className="max-w-7xl mx-auto flex items-center space-x-1.5 min-w-max">
          {screens.map((s) => (
            <button
              key={s.num}
              onClick={() => setActiveScreen(s.num)}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition-all flex items-center space-x-1.5 ${
                activeScreen === s.num
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <span className="w-4 h-4 rounded-full bg-slate-800/80 text-[10px] flex items-center justify-center">
                {s.num}
              </span>
              <span>{s.title}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 p-4 sm:p-8 flex items-center justify-center">
        {viewMode === 'simulator' ? (
          /* Phone Simulator View */
          <div className="flex flex-col lg:flex-row items-center justify-center gap-8 max-w-6xl w-full">
            {/* Phone Frame */}
            <div className="relative w-[340px] sm:w-[375px] h-[720px] bg-slate-950 rounded-[48px] p-3 shadow-2xl border-4 border-slate-700 ring-1 ring-slate-800 flex flex-col shrink-0">
              {/* Dynamic Island / Notch */}
              <div className="absolute top-6 left-1/2 -translate-x-1/2 w-28 h-5 bg-slate-950 rounded-full z-30 flex items-center justify-center">
                <div className="w-2.5 h-2.5 rounded-full bg-slate-800"></div>
              </div>

              {/* Screen Body */}
              <div className="flex-1 rounded-[38px] overflow-hidden bg-white relative">
                {renderScreenContent(activeScreen)}
              </div>

              {/* Bottom Home Indicator */}
              <div className="w-32 h-1 bg-slate-700 rounded-full mx-auto mt-2.5"></div>
            </div>

            {/* Sidebar Inspector & Quick Jumps */}
            <div className="w-full max-w-md space-y-5 text-slate-200">
              <div className="bg-slate-800/80 p-5 rounded-3xl border border-slate-700 shadow-xl space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-blue-400 uppercase tracking-wider">
                    {screens.find((s) => s.num === activeScreen)?.group}
                  </span>
                  <span className="text-xs font-black bg-blue-600/30 text-blue-300 px-2.5 py-0.5 rounded-full border border-blue-500/40">
                    Screen {activeScreen} of 23
                  </span>
                </div>
                <h3 className="text-xl font-black text-white">
                  {screens.find((s) => s.num === activeScreen)?.title}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Faithfully reconstructed from the master UI storyboard for KroRent. Built with Tailwind CSS, React, Lucide Icons, and fully linked to PostgreSQL database entities.
                </p>

                {/* Quick Prev / Next */}
                <div className="flex space-x-2 pt-2">
                  <button
                    disabled={activeScreen === 1}
                    onClick={() => {
                      const idx = screens.findIndex((s) => s.num === activeScreen);
                      if (idx > 0) setActiveScreen(screens[idx - 1].num);
                    }}
                    className="flex-1 py-2.5 bg-slate-700 hover:bg-slate-600 disabled:opacity-40 rounded-xl text-xs font-bold text-white transition-all flex items-center justify-center space-x-1"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Previous Screen</span>
                  </button>
                  <button
                    disabled={activeScreen === 23}
                    onClick={() => {
                      const idx = screens.findIndex((s) => s.num === activeScreen);
                      if (idx < screens.length - 1) setActiveScreen(screens[idx + 1].num);
                    }}
                    className="flex-1 py-2.5 bg-blue-600 hover:bg-blue-500 disabled:opacity-40 rounded-xl text-xs font-bold text-white transition-all flex items-center justify-center space-x-1 shadow-md shadow-blue-600/25"
                  >
                    <span>Next Screen</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Direct Route Links */}
              <div className="bg-slate-800/80 p-5 rounded-3xl border border-slate-700 shadow-xl space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Jump to Full Application Routes</h4>
                <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
                  <Link to="/" className="p-2.5 bg-slate-700/60 rounded-xl hover:bg-slate-700 hover:text-blue-400 transition-colors">
                    🏠 Full Web Home
                  </Link>
                  <Link to="/services" className="p-2.5 bg-slate-700/60 rounded-xl hover:bg-slate-700 hover:text-blue-400 transition-colors">
                    🚗 Services Catalog
                  </Link>
                  <Link to="/login" className="p-2.5 bg-slate-700/60 rounded-xl hover:bg-slate-700 hover:text-blue-400 transition-colors">
                    🔑 Consumer Login
                  </Link>
                  <Link to="/admin/login" className="p-2.5 bg-slate-700/60 rounded-xl hover:bg-slate-700 hover:text-amber-400 transition-colors">
                    🛡️ Admin Portal
                  </Link>
                  <a
                    href="http://localhost:5000/api-docs"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 bg-slate-700/60 rounded-xl hover:bg-slate-700 hover:text-emerald-400 transition-colors col-span-2 flex items-center justify-between"
                  >
                    <span>📄 Swagger API Documentation</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Grid View of all 23 screens */
          <div className="max-w-7xl mx-auto w-full space-y-10">
            {/* Group 1: Auth & Onboarding */}
            <div>
              <div className="border-b border-slate-800 pb-3 mb-6">
                <h2 className="text-lg font-black text-blue-400">1. Onboarding & Authentication (Screens 1 to 8)</h2>
                <p className="text-xs text-slate-400">Splash, 3 onboarding slides, login, OTP verification, complete profile, choose mode.</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                  <div key={num} className="flex flex-col items-center">
                    <span className="text-xs font-bold text-slate-400 mb-2">Screen {num}</span>
                    <div className="w-[280px] h-[560px] bg-white rounded-3xl overflow-hidden shadow-2xl border-4 border-slate-800">
                      {renderScreenContent(num)}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Group 2: Customer Flow */}
            <div>
              <div className="border-b border-slate-800 pb-3 mb-6">
                <h2 className="text-lg font-black text-sky-400">2. Customer Flow — Book Services (Screens 9 to 16)</h2>
                <p className="text-xs text-slate-400">Home, select category, browse & filter, view details, booking details, payment, track booking.</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                {[9, 10, 11, 12, 13, 14, 16].map((num) => (
                  <div key={num} className="flex flex-col items-center">
                    <span className="text-xs font-bold text-slate-400 mb-2">Screen {num}</span>
                    <div className="w-[280px] h-[560px] bg-white rounded-3xl overflow-hidden shadow-2xl border-4 border-slate-800">
                      {renderScreenContent(num)}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Group 3: Provider Flow */}
            <div>
              <div className="border-b border-slate-800 pb-3 mb-6">
                <h2 className="text-lg font-black text-emerald-400">3. Provider Flow — List & Earn (Screens 17 to 23)</h2>
                <p className="text-xs text-slate-400">Provider dashboard, add service, create vehicle listing, preview, manage bookings, earnings, profile & settings.</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                {[17, 18, 19, 20, 21, 22, 23].map((num) => (
                  <div key={num} className="flex flex-col items-center">
                    <span className="text-xs font-bold text-slate-400 mb-2">Screen {num}</span>
                    <div className="w-[280px] h-[560px] bg-white rounded-3xl overflow-hidden shadow-2xl border-4 border-slate-800">
                      {renderScreenContent(num)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default StoryboardShowcase;
