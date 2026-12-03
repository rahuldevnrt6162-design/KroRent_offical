import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { listingService } from '../../services/listingService';
import { bookingService } from '../../services/bookingService';
import { paymentService } from '../../services/paymentService';
import { useAuth } from '../../context/AuthContext';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { 
  Calendar, 
  MapPin, 
  Tag, 
  CreditCard, 
  ShieldCheck, 
  ArrowRight, 
  CheckCircle2, 
  Clock,
  AlertCircle
} from 'lucide-react';

export const CustomerBookingFlowPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  // Fetch listing details
  const { data: listingRes, isLoading } = useQuery({
    queryKey: ['listing', id],
    queryFn: () => listingService.getById(id),
  });

  const listing = listingRes?.data;

  // Form states
  const [startDate, setStartDate] = useState(
    new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split('T')[0]
  );
  const [endDate, setEndDate] = useState(
    new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
  );
  const [serviceAddress, setServiceAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [couponCode, setCouponCode] = useState('');
  const [discountApplied, setDiscountApplied] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState('GATEWAY_UPI');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');

  if (isLoading) {
    return (
      <DashboardLayout role="CUSTOMER">
        <div className="py-20 text-center text-slate-500 font-medium">Loading booking checkout...</div>
      </DashboardLayout>
    );
  }

  if (!listing) {
    return (
      <DashboardLayout role="CUSTOMER">
        <div className="py-20 text-center text-slate-500 font-medium">Listing not found.</div>
      </DashboardLayout>
    );
  }

  // Calculate days & totals
  const start = new Date(startDate);
  const end = new Date(endDate);
  const diffTime = Math.abs(end - start);
  const diffDays = Math.max(1, Math.ceil(diffTime / (1000 * 60 * 60 * 24)));

  const basePrice = Number(listing.basePrice);
  const deposit = Number(listing.securityDeposit || 0);
  const subtotal = basePrice * diffDays;
  const totalAmount = Math.max(0, subtotal + deposit - discountApplied);

  const applyCoupon = () => {
    if (couponCode.toUpperCase() === 'WELCOME500' && subtotal >= 1500) {
      setDiscountApplied(500);
      setServerError('');
    } else if (couponCode.toUpperCase() === 'KRORENT15') {
      const disc = Math.min(750, (subtotal * 15) / 100);
      setDiscountApplied(disc);
      setServerError('');
    } else {
      setServerError('Invalid coupon code or minimum booking requirement not met.');
    }
  };

  const handleCreateBookingAndPay = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setServerError('');

    try {
      // 1. Create booking on backend (checks conflicts, stores in db)
      const bookingRes = await bookingService.create({
        listingId: listing.id,
        startDate: new Date(startDate).toISOString(),
        endDate: new Date(endDate).toISOString(),
        totalDaysHours: diffDays,
        serviceAddress: serviceAddress || listing.city,
        notes,
        couponCode: discountApplied > 0 ? couponCode : undefined,
      });

      const newBooking = bookingRes?.data;
      if (!newBooking) {
        throw new Error('Booking could not be created');
      }

      // 2. Create payment order
      const orderRes = await paymentService.createOrder({
        bookingId: newBooking.id,
        method: paymentMethod,
      });

      // 3. Confirm / verify payment signature
      await paymentService.verify({
        transactionId: orderRes?.data?.transactionId,
        paymentSignature: `SIG_${Date.now()}_VERIFIED`,
      });

      // 4. Redirect to tracking screen
      navigate(`/customer/track/${newBooking.id}`);
    } catch (err) {
      setServerError(err.message || 'Error processing reservation and escrow payment.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <DashboardLayout role="CUSTOMER">
      <div className="max-w-4xl mx-auto space-y-8">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-blue-600">Booking Reservation</span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-blue-950 mt-1">Review & Confirm Booking</h1>
          <p className="text-slate-500 text-sm mt-1">Choose rental dates, service location, and complete payment.</p>
        </div>

        {serverError && (
          <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-600 text-sm font-semibold flex items-center space-x-2">
            <AlertCircle className="w-5 h-5 shrink-0" />
            <span>{serverError}</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Listing Summary Card */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200 flex items-center space-x-4">
              <img
                src={listing.images?.[0]?.url || 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=200'}
                alt=""
                className="w-20 h-20 rounded-xl object-cover bg-slate-100 shrink-0"
              />
              <div>
                <span className="text-[11px] font-bold text-blue-600 uppercase tracking-wider">
                  {listing.category?.name}
                </span>
                <h3 className="font-bold text-slate-900 text-base leading-snug">{listing.title}</h3>
                <p className="text-xs text-slate-400 mt-1 flex items-center">
                  <MapPin className="w-3.5 h-3.5 mr-1" />
                  {listing.city}
                </p>
              </div>
            </div>

            {/* Dates Selection */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-4">
              <h3 className="text-base font-bold text-blue-950">1. Schedule & Duration</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Start Date / Pickup</label>
                  <input
                    type="date"
                    min={new Date().toISOString().split('T')[0]}
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">End Date / Return</label>
                  <input
                    type="date"
                    min={startDate}
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
              <p className="text-xs text-blue-600 font-semibold bg-blue-50 p-2.5 rounded-xl">
                Duration: <span className="font-extrabold">{diffDays} {listing.pricingType === 'HOURLY' ? 'Hours' : 'Days'}</span> selected.
              </p>
            </div>

            {/* Delivery/Service Location */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-4">
              <h3 className="text-base font-bold text-blue-950">2. Service Address / Delivery</h3>
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Delivery / Service Address</label>
                <input
                  type="text"
                  required
                  value={serviceAddress}
                  onChange={(e) => setServiceAddress(e.target.value)}
                  placeholder="e.g. Flat 402, Sea Green Apartments, Bandra West"
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Special Instructions (Optional)</label>
                <textarea
                  rows="2"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Any requirements or preferred timing..."
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
                ></textarea>
              </div>
            </div>

            {/* Payment Method */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-4">
              <h3 className="text-base font-bold text-blue-950">3. Escrow Payment Method</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {[
                  { id: 'GATEWAY_UPI', label: 'UPI (GPay / PhonePe)' },
                  { id: 'GATEWAY_CARD', label: 'Credit / Debit Card' },
                  { id: 'GATEWAY_NETBANKING', label: 'NetBanking' },
                ].map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setPaymentMethod(m.id)}
                    className={`p-3.5 rounded-xl border text-left font-bold text-xs transition-all ${
                      paymentMethod === m.id
                        ? 'border-blue-600 bg-blue-50/70 text-blue-700 shadow-xs'
                        : 'border-slate-200 text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Price Breakdown Sidebar */}
          <div>
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-lg shadow-blue-950/5 space-y-6 sticky top-28">
              <h3 className="text-lg font-black text-blue-950">Payment Summary</h3>

              {/* Coupon */}
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Coupon Code</label>
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    placeholder="e.g. WELCOME500"
                    className="flex-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs uppercase font-bold focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={applyCoupon}
                    className="px-4 py-2 bg-slate-800 hover:bg-slate-900 text-white font-bold text-xs rounded-xl"
                  >
                    Apply
                  </button>
                </div>
              </div>

              {/* Breakdown */}
              <div className="space-y-2.5 text-xs font-semibold text-slate-600 border-t border-slate-100 pt-4">
                <div className="flex justify-between">
                  <span>Base Rate (₹{basePrice} × {diffDays} {listing.pricingType === 'HOURLY' ? 'hrs' : 'days'})</span>
                  <span className="font-bold text-slate-800">₹{subtotal.toLocaleString()}</span>
                </div>

                {deposit > 0 && (
                  <div className="flex justify-between text-slate-600">
                    <span>Refundable Deposit</span>
                    <span className="font-bold text-slate-800">₹{deposit.toLocaleString()}</span>
                  </div>
                )}

                {discountApplied > 0 && (
                  <div className="flex justify-between text-emerald-600">
                    <span>Coupon Discount</span>
                    <span className="font-bold">-₹{discountApplied.toLocaleString()}</span>
                  </div>
                )}

                <div className="flex justify-between border-t border-slate-200 pt-3 text-base font-black text-blue-950">
                  <span>Total Amount</span>
                  <span>₹{totalAmount.toLocaleString()}</span>
                </div>
              </div>

              <button
                type="button"
                disabled={isSubmitting}
                onClick={handleCreateBookingAndPay}
                className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-sm rounded-xl shadow-md shadow-blue-500/25 transition-all flex items-center justify-center space-x-2 disabled:opacity-50"
              >
                <span>{isSubmitting ? 'Confirming Escrow...' : 'Confirm & Pay Securely'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="text-[11px] text-center text-slate-400 space-y-1">
                <p className="flex items-center justify-center text-emerald-600 font-bold">
                  <ShieldCheck className="w-3.5 h-3.5 mr-1" /> 100% Escrow Protection
                </p>
                <p>Funds released to provider only after verified service.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

