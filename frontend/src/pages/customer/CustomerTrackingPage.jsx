import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { bookingService } from '../../services/bookingService';
import apiClient from '../../services/api';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { 
  CheckCircle2, 
  Clock, 
  MapPin, 
  Phone, 
  AlertCircle, 
  Star, 
  ShieldCheck, 
  ArrowLeft,
  XCircle
} from 'lucide-react';

export const CustomerTrackingPage = () => {
  const { id } = useParams();
  const queryClient = useQueryClient();

  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [submittingReview, setSubmittingReview] = useState(false);
  const [reviewSuccess, setReviewSuccess] = useState(false);

  const { data: bookingRes, isLoading, refetch } = useQuery({
    queryKey: ['booking-track', id],
    queryFn: () => bookingService.getById(id),
  });

  const booking = bookingRes?.data;

  // Status index for stepper
  const steps = [
    { key: 'PENDING', title: 'Booking Requested', desc: 'Awaiting provider verification' },
    { key: 'ACCEPTED', title: 'Confirmed & Escrow Secured', desc: 'Provider accepted your dates' },
    { key: 'IN_PROGRESS', title: 'Out / In Service', desc: 'Rental active or service underway' },
    { key: 'COMPLETED', title: 'Completed', desc: 'Item returned / service delivered' },
  ];

  const getStepIndex = (status) => {
    switch (status) {
      case 'PENDING': return 0;
      case 'ACCEPTED': return 1;
      case 'IN_PROGRESS': return 2;
      case 'COMPLETED': return 3;
      case 'CANCELLED': return -1;
      default: return 0;
    }
  };

  const currentStep = getStepIndex(booking?.status);

  const handleCancelBooking = async () => {
    if (window.confirm('Are you sure you want to cancel this booking?')) {
      await bookingService.updateStatus(id, {
        status: 'CANCELLED',
        cancellationReason: 'Cancelled by customer',
      });
      refetch();
    }
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    setSubmittingReview(true);
    try {
      await apiClient.post('/reviews', {
        bookingId: booking.id,
        rating: reviewRating,
        comment: reviewComment,
      });
      setReviewSuccess(true);
      refetch();
    } catch (err) {
      alert(err.message || 'Error submitting review');
    } finally {
      setSubmittingReview(false);
    }
  };

  if (isLoading) {
    return (
      <DashboardLayout role="CUSTOMER">
        <div className="py-20 text-center text-slate-500 font-medium">Loading tracking status...</div>
      </DashboardLayout>
    );
  }

  if (!booking) {
    return (
      <DashboardLayout role="CUSTOMER">
        <div className="py-20 text-center text-slate-500 font-medium">Booking record not found.</div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout role="CUSTOMER">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <Link
            to="/customer/bookings"
            className="inline-flex items-center text-xs font-bold text-slate-500 hover:text-blue-600 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-1" />
            <span>Back to My Bookings</span>
          </Link>
          <span className="text-xs font-bold text-slate-400">Order Ref: #{booking.bookingNumber}</span>
        </div>

        {/* Live Stepper Tracker */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-5 mb-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600">Live Status Tracking</span>
              <h1 className="text-2xl font-black text-blue-950 mt-0.5">Booking #{booking.bookingNumber}</h1>
            </div>
            <div>
              <span className={`px-3 py-1.5 rounded-full text-xs font-extrabold ${
                booking.status === 'COMPLETED' ? 'bg-emerald-50 text-emerald-700' :
                booking.status === 'CANCELLED' ? 'bg-red-50 text-red-700' : 'bg-blue-50 text-blue-700'
              }`}>
                {booking.status}
              </span>
            </div>
          </div>

          {booking.status === 'CANCELLED' ? (
            <div className="p-6 rounded-2xl bg-red-50 border border-red-200 text-center my-4">
              <XCircle className="w-12 h-12 text-red-500 mx-auto mb-2" />
              <h3 className="text-lg font-bold text-red-900">This Booking was Cancelled</h3>
              <p className="text-xs text-red-600 mt-1">
                Reason: {booking.cancellationReason || 'Cancelled by customer or provider'}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 sm:gap-2 relative">
              {steps.map((st, idx) => {
                const isPassed = currentStep >= idx;
                const isCurrent = currentStep === idx;
                return (
                  <div key={st.key} className="flex flex-col items-center text-center relative z-10">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center font-extrabold text-sm mb-3 transition-all ${
                        isPassed
                          ? 'bg-blue-600 text-white shadow-md shadow-blue-500/30'
                          : 'bg-slate-100 text-slate-400 border border-slate-200'
                      } ${isCurrent ? 'ring-4 ring-blue-100' : ''}`}
                    >
                      {isPassed ? <CheckCircle2 className="w-5 h-5" /> : idx + 1}
                    </div>
                    <span className={`text-xs font-bold ${isPassed ? 'text-blue-950' : 'text-slate-400'}`}>
                      {st.title}
                    </span>
                    <span className="text-[11px] text-slate-400 mt-0.5 leading-tight">{st.desc}</span>
                  </div>
                );
              })}
            </div>
          )}

          {/* Cancellation button if still pending */}
          {booking.status === 'PENDING' && (
            <div className="mt-8 pt-6 border-t border-slate-100 text-right">
              <button
                onClick={handleCancelBooking}
                className="px-4 py-2 border border-red-200 text-red-600 hover:bg-red-50 text-xs font-bold rounded-xl transition-colors"
              >
                Cancel Booking Request
              </button>
            </div>
          )}
        </div>

        {/* Item & Provider Summary */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Item details */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-4">
            <h3 className="font-bold text-slate-900 text-base">Reserved Item / Service</h3>
            <div className="flex items-center space-x-3">
              <img
                src={booking.listing?.images?.[0]?.url || 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=200'}
                alt=""
                className="w-16 h-16 rounded-xl object-cover bg-slate-100 shrink-0"
              />
              <div>
                <h4 className="font-bold text-slate-900 text-sm">{booking.listing?.title}</h4>
                <p className="text-xs text-slate-400">{booking.listing?.category?.name}</p>
                <p className="text-xs font-bold text-blue-950 mt-1">₹{Number(booking.totalAmount).toLocaleString()}</p>
              </div>
            </div>

            <div className="border-t border-slate-100 pt-3 space-y-1.5 text-xs text-slate-600">
              <div className="flex justify-between">
                <span>Start Date:</span>
                <span className="font-bold">{new Date(booking.startDate).toLocaleDateString()}</span>
              </div>
              <div className="flex justify-between">
                <span>End Date:</span>
                <span className="font-bold">{new Date(booking.endDate).toLocaleDateString()}</span>
              </div>
              <div className="flex justify-between">
                <span>Service Address:</span>
                <span className="font-bold">{booking.serviceAddress || 'Self pickup'}</span>
              </div>
            </div>
          </div>

          {/* Provider details */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-4">
            <h3 className="font-bold text-slate-900 text-base">Provider Contact</h3>
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-700 font-bold flex items-center justify-center text-lg">
                {booking.listing?.provider?.businessName?.[0] || 'P'}
              </div>
              <div>
                <h4 className="font-bold text-slate-900 text-sm">{booking.listing?.provider?.businessName || 'Verified Partner'}</h4>
                <p className="text-xs text-slate-500 flex items-center mt-0.5">
                  <Phone className="w-3.5 h-3.5 mr-1 text-slate-400" />
                  {booking.listing?.provider?.user?.phone || '+91 Verified Partner'}
                </p>
              </div>
            </div>

            <div className="p-3 bg-blue-50/70 rounded-xl border border-blue-100 text-xs text-blue-900 font-medium">
              Payment is held safely in escrow. Only confirm completion when the service meets satisfaction.
            </div>
          </div>
        </div>

        {/* Leave Review Box if Completed */}
        {booking.status === 'COMPLETED' && !booking.review && (
          <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200">
            {reviewSuccess ? (
              <div className="text-center py-4 text-emerald-600 font-bold text-sm">
                Thank you! Your verified review has been submitted.
              </div>
            ) : (
              <form onSubmit={handleReviewSubmit} className="space-y-4">
                <h3 className="text-lg font-bold text-blue-950">Rate & Review Your Experience</h3>
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Rating (1 to 5 Stars)</label>
                  <div className="flex items-center space-x-2">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setReviewRating(s)}
                        className="p-1 focus:outline-none"
                      >
                        <Star className={`w-6 h-6 ${s <= reviewRating ? 'fill-amber-400 text-amber-400' : 'text-slate-300'}`} />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Your Review</label>
                  <textarea
                    rows="3"
                    required
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                    placeholder="Share how the service or rental was..."
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={submittingReview}
                  className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-xs"
                >
                  {submittingReview ? 'Submitting...' : 'Post Verified Review'}
                </button>
              </form>
            )}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

