import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { loginSchema } from '../../schemas/authSchemas';
import { useAuth } from '../../context/AuthContext';
import { authService } from '../../services/authService';
import { 
  ArrowLeft, 
  ArrowRight, 
  Phone, 
  Mail, 
  Lock, 
  ShieldCheck, 
  CheckCircle2 
} from 'lucide-react';

export const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || null;

  // Tabs: 'mobile' vs 'email'
  const [tab, setTab] = useState('mobile');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [serverError, setServerError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
  });

  // Handle Mobile Number Continue -> triggers OTP flow (Screen 5 to Screen 6)
  const handleMobileContinue = async (e) => {
    e.preventDefault();
    if (!phoneNumber || phoneNumber.length < 10) {
      setServerError('Please enter a valid 10-digit mobile number');
      return;
    }
    setIsSubmitting(true);
    setServerError('');
    try {
      await authService.sendOtp(phoneNumber);
      // Navigate to OTP Verification (Screen 6)
      navigate('/verify-otp', { state: { phone: phoneNumber } });
    } catch (err) {
      setServerError(err.message || 'Unable to send OTP. Please check mobile number.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle Email + Password Login
  const handleEmailLogin = async (data) => {
    setIsSubmitting(true);
    setServerError('');
    try {
      const user = await login(data.identifier, data.password);
      if (from) {
        navigate(from, { replace: true });
      } else if (user.role === 'PROVIDER') {
        navigate('/provider/dashboard', { replace: true });
      } else if (user.role === 'ADMIN') {
        navigate('/admin/dashboard', { replace: true });
      } else {
        navigate('/customer/dashboard', { replace: true });
      }
    } catch (err) {
      setServerError(err.message || 'Invalid email or password.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const quickFillCustomer = () => {
    setTab('email');
    setValue('identifier', 'customer@krorent.com');
    setValue('password', 'Password@123');
  };

  const quickFillProvider = () => {
    setTab('email');
    setValue('identifier', 'rajesh.motors@krorent.com');
    setValue('password', 'Password@123');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between p-6 sm:p-10 font-sans max-w-md mx-auto w-full">
      {/* Top Header */}
      <div className="flex items-center justify-between w-full">
        <Link
          to="/onboarding"
          className="p-2 rounded-xl text-slate-600 hover:bg-slate-200/60 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <span className="text-xs font-bold text-slate-400">Screen 5 of 8</span>
        <div className="w-8"></div>
      </div>

      {/* Main Form Content */}
      <div className="my-auto py-6 space-y-6">
        {/* Title */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-blue-600 text-white flex items-center justify-center font-black text-2xl mx-auto shadow-md shadow-blue-500/20">
            K
          </div>
          <h1 className="text-3xl font-black text-blue-950 tracking-tight">
            Kro<span className="text-blue-600">Rent</span>
          </h1>
          <h2 className="text-xl font-bold text-slate-900">Welcome Back!</h2>
          <p className="text-xs text-slate-500">Login or create your account</p>
        </div>

        {/* Tabs: Mobile vs Email */}
        <div className="flex bg-slate-200/80 p-1 rounded-2xl">
          <button
            type="button"
            onClick={() => {
              setTab('mobile');
              setServerError('');
            }}
            className={`flex-1 py-2.5 text-xs font-bold rounded-xl transition-all ${
              tab === 'mobile'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Mobile
          </button>
          <button
            type="button"
            onClick={() => {
              setTab('email');
              setServerError('');
            }}
            className={`flex-1 py-2.5 text-xs font-bold rounded-xl transition-all ${
              tab === 'email'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Email
          </button>
        </div>

        {serverError && (
          <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-600 text-xs font-semibold">
            {serverError}
          </div>
        )}

        {/* Tab 1: Mobile with Flag & +91 prefix (Matching Screen 5) */}
        {tab === 'mobile' && (
          <form onSubmit={handleMobileContinue} className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700 block">Mobile Number</label>
              <div className="flex items-center bg-white border border-slate-200 rounded-2xl overflow-hidden focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-transparent transition-all">
                {/* Indian Flag + country code */}
                <div className="flex items-center space-x-1.5 px-3 py-3 bg-slate-50 border-r border-slate-200 shrink-0">
                  <span className="text-base">🇮🇳</span>
                  <span className="text-xs font-bold text-slate-700">+91</span>
                </div>
                <input
                  type="tel"
                  maxLength="10"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, ''))}
                  placeholder="98765 43210"
                  className="w-full px-3.5 py-3 text-sm font-bold text-slate-900 placeholder-slate-400 focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-sm rounded-2xl shadow-md shadow-blue-500/25 transition-all flex items-center justify-center space-x-2 disabled:opacity-50"
            >
              <span>{isSubmitting ? 'Sending OTP...' : 'Continue'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        )}

        {/* Tab 2: Email + Password */}
        {tab === 'email' && (
          <form onSubmit={handleSubmit(handleEmailLogin)} className="space-y-3">
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">Email or Phone</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                <input
                  type="text"
                  {...register('identifier')}
                  placeholder="name@example.com"
                  className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-2xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              {errors.identifier && <p className="text-xs text-red-500 mt-1">{errors.identifier.message}</p>}
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">Password</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                <input
                  type="password"
                  {...register('password')}
                  placeholder="Enter password"
                  className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-2xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              {errors.password && <p className="text-xs text-red-500 mt-1">{errors.password.message}</p>}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-sm rounded-2xl shadow-md shadow-blue-500/25 transition-all disabled:opacity-50 mt-2"
            >
              {isSubmitting ? 'Signing in...' : 'Sign In'}
            </button>
          </form>
        )}

        {/* Social Login Buttons (Screen 5) */}
        <div className="space-y-3 pt-2">
          <div className="relative text-center">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-200"></div></div>
            <span className="relative bg-slate-50 px-3 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              or continue with
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => {
                setPhoneNumber('9999900002');
                setTab('mobile');
              }}
              className="py-2.5 px-4 bg-white hover:bg-slate-50 border border-slate-200 rounded-2xl text-xs font-bold text-slate-700 flex items-center justify-center space-x-2 shadow-2xs"
            >
              <span className="font-extrabold text-blue-600">G</span>
              <span>Google</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setPhoneNumber('9876543210');
                setTab('mobile');
              }}
              className="py-2.5 px-4 bg-white hover:bg-slate-50 border border-slate-200 rounded-2xl text-xs font-bold text-slate-700 flex items-center justify-center space-x-2 shadow-2xs"
            >
              <span className="font-extrabold text-slate-900"></span>
              <span>Apple</span>
            </button>
          </div>
        </div>

        {/* Demo Fast Autofill */}
        <div className="pt-2 flex justify-center space-x-3 text-xs">
          <button
            type="button"
            onClick={quickFillCustomer}
            className="text-blue-600 hover:underline font-bold"
          >
            Fill Customer Demo
          </button>
          <span className="text-slate-300">•</span>
          <button
            type="button"
            onClick={quickFillProvider}
            className="text-blue-600 hover:underline font-bold"
          >
            Fill Provider Demo
          </button>
        </div>

        {/* Terms footer */}
        <p className="text-[11px] text-center text-slate-400 leading-relaxed px-4">
          By continuing, you agree to our{' '}
          <a href="#" className="underline font-semibold text-slate-600">Terms & Conditions</a> and{' '}
          <a href="#" className="underline font-semibold text-slate-600">Privacy Policy</a>.
        </p>
      </div>

      {/* Discrete Administrator Portal Link at Bottom */}
      <footer className="text-center pt-4 border-t border-slate-200/80">
        <Link
          to="/admin/login"
          className="text-xs font-bold text-slate-500 hover:text-blue-600 transition-colors inline-flex items-center space-x-1"
        >
          <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
          <span>System Administrator? Access Admin Portal →</span>
        </Link>
      </footer>
    </div>
  );
};

export default LoginPage;
