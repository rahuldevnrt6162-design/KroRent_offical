import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { listingService } from '../../services/listingService';
import { useAuth } from '../../context/AuthContext';
import { Navbar } from '../../components/layout/Navbar';
import { Footer } from '../../components/layout/Footer';
import { 
  Star, 
  MapPin, 
  ShieldCheck, 
  Calendar, 
  Clock, 
  CheckCircle2, 
  User, 
  Share2, 
  Heart,
  ArrowRight,
  Info
} from 'lucide-react';

export const ListingDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [selectedImage, setSelectedImage] = useState(0);

  const { data: listingRes, isLoading } = useQuery({
    queryKey: ['listing', id],
    queryFn: () => listingService.getById(id),
  });

  const listing = listingRes?.data;

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 py-16 text-center">
          <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-600 font-medium">Loading listing details...</p>
        </div>
      </div>
    );
  }

  if (!listing) {
    return (
      <div className="min-h-screen bg-white">
        <Navbar />
        <div className="max-w-md mx-auto px-4 py-20 text-center">
          <h2 className="text-2xl font-bold text-blue-950">Listing Not Found</h2>
          <p className="text-slate-500 mt-2">The requested listing does not exist or has been removed.</p>
          <Link to="/services" className="mt-6 inline-block px-6 py-2.5 bg-blue-600 text-white font-bold rounded-xl">
            Browse All Services
          </Link>
        </div>
      </div>
    );
  }

  const handleBookNow = () => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: { pathname: `/customer/book/${listing.id}` } } });
    } else {
      navigate(`/customer/book/${listing.id}`);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1">
        {/* Breadcrumb */}
        <div className="flex items-center space-x-2 text-xs font-semibold text-slate-500 mb-6">
          <Link to="/" className="hover:text-blue-600">Home</Link>
          <span>/</span>
          <Link to="/services" className="hover:text-blue-600">Services</Link>
          <span>/</span>
          <Link to={`/services/${listing.category?.slug}`} className="hover:text-blue-600">{listing.category?.name}</Link>
          <span>/</span>
          <span className="text-slate-800 truncate max-w-xs">{listing.title}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column (Images, Details, Attributes, Reviews) */}
          <div className="lg:col-span-2 space-y-8">
            {/* Gallery */}
            <div className="bg-white rounded-2xl p-4 border border-slate-200">
              <div className="h-80 sm:h-96 rounded-xl overflow-hidden bg-slate-100">
                <img
                  src={listing.images?.[selectedImage]?.url || listing.images?.[0]?.url}
                  alt={listing.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {listing.images && listing.images.length > 1 && (
                <div className="flex gap-3 mt-4 overflow-x-auto pb-2">
                  {listing.images.map((img, idx) => (
                    <button
                      key={img.id || idx}
                      onClick={() => setSelectedImage(idx)}
                      className={`w-20 h-20 rounded-xl overflow-hidden shrink-0 border-2 transition-all ${
                        selectedImage === idx ? 'border-blue-600 scale-102 shadow-sm' : 'border-transparent opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img src={img.url} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Description & Attributes */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 space-y-6">
              <div>
                <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-blue-50 text-blue-700">
                  {listing.category?.name}
                </span>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-blue-950 mt-2">
                  {listing.title}
                </h1>
                <div className="flex flex-wrap items-center gap-4 mt-3 text-xs sm:text-sm font-semibold text-slate-500">
                  <span className="flex items-center text-slate-700">
                    <MapPin className="w-4 h-4 text-blue-600 mr-1" />
                    {listing.city} {listing.serviceArea ? `(${listing.serviceArea})` : ''}
                  </span>
                  <span className="flex items-center text-amber-600">
                    <Star className="w-4 h-4 fill-amber-400 text-amber-400 mr-1" />
                    {listing.ratingAverage || 5.0} ({listing.ratingCount || 0} reviews)
                  </span>
                  <span className="flex items-center text-emerald-600">
                    <ShieldCheck className="w-4 h-4 mr-1" />
                    Verified Provider
                  </span>
                </div>
              </div>

              <div className="border-t border-slate-100 pt-6">
                <h3 className="text-lg font-bold text-blue-950 mb-3">About this Service / Rental</h3>
                <p className="text-slate-600 text-sm leading-relaxed whitespace-pre-line">
                  {listing.description}
                </p>
              </div>

              {/* Attributes Specifications */}
              {listing.attributes && Object.keys(listing.attributes).length > 0 && (
                <div className="border-t border-slate-100 pt-6">
                  <h3 className="text-lg font-bold text-blue-950 mb-4">Specifications & Features</h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {Object.entries(listing.attributes).map(([key, value]) => (
                      <div key={key} className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                        <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
                          {key.replace(/([A-Z])/g, ' $1')}
                        </span>
                        <span className="text-sm font-bold text-slate-800 mt-0.5 block truncate">
                          {Array.isArray(value) ? value.join(', ') : String(value)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Provider Info Box */}
              <div className="border-t border-slate-100 pt-6 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-700 font-bold flex items-center justify-center text-lg">
                    {listing.provider?.businessName?.[0] || 'P'}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">{listing.provider?.businessName || 'Verified Partner'}</h4>
                    <p className="text-xs text-slate-500">Member since {new Date(listing.createdAt).getFullYear()}</p>
                  </div>
                </div>

                <div className="text-right">
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700">
                    <CheckCircle2 className="w-3.5 h-3.5 mr-1" /> ID Verified
                  </span>
                </div>
              </div>
            </div>

            {/* Customer Reviews */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200">
              <h3 className="text-xl font-bold text-blue-950 mb-4">
                Customer Reviews ({listing.reviews?.length || 0})
              </h3>

              {listing.reviews && listing.reviews.length > 0 ? (
                <div className="space-y-4">
                  {listing.reviews.map((rev) => (
                    <div key={rev.id} className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-2">
                          <div className="w-8 h-8 rounded-full bg-blue-200 text-blue-800 font-bold flex items-center justify-center text-xs">
                            {rev.user?.profile?.firstName?.[0] || 'U'}
                          </div>
                          <div>
                            <p className="text-xs font-bold text-slate-800">
                              {rev.user?.profile?.firstName || 'Verified Customer'}
                            </p>
                            <p className="text-[10px] text-slate-400">
                              {new Date(rev.createdAt).toLocaleDateString()}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center text-amber-500">
                          {[...Array(rev.rating)].map((_, i) => (
                            <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                          ))}
                        </div>
                      </div>

                      <p className="text-xs text-slate-600 mt-2">{rev.comment}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-slate-500 text-sm">No reviews yet for this listing. Be the first to book and review!</p>
              )}
            </div>
          </div>

          {/* Right Column (Sticky Booking Card) */}
          <div>
            <div className="sticky top-28 bg-white rounded-2xl p-6 border border-slate-200 shadow-lg shadow-blue-950/5 space-y-6">
              <div className="flex items-baseline justify-between border-b border-slate-100 pb-5">
                <div>
                  <span className="text-xs text-slate-400 font-medium block">Rental Price</span>
                  <div className="text-3xl font-black text-blue-950">
                    ₹{Number(listing.basePrice).toLocaleString()}
                    <span className="text-sm font-semibold text-slate-500">
                      /{listing.pricingType?.toLowerCase() || 'day'}
                    </span>
                  </div>
                </div>

                {Number(listing.securityDeposit) > 0 && (
                  <div className="text-right">
                    <span className="text-xs text-slate-400 font-medium block">Refundable Deposit</span>
                    <span className="text-sm font-bold text-slate-700">
                      ₹{Number(listing.securityDeposit).toLocaleString()}
                    </span>
                  </div>
                )}
              </div>

              {/* Highlights */}
              <div className="space-y-3 text-xs font-semibold text-slate-600">
                <div className="flex items-center space-x-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>Free cancellation up to 24h prior</span>
                </div>
                <div className="flex items-center space-x-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>Secure Escrow Payment Gateway</span>
                </div>
                <div className="flex items-center space-x-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>100% Verified listing guarantee</span>
                </div>
              </div>

              {/* Book CTA */}
              <button
                onClick={handleBookNow}
                className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-base rounded-xl shadow-md shadow-blue-500/25 transition-all flex items-center justify-center space-x-2"
              >
                <span>Proceed to Book</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <p className="text-[11px] text-center text-slate-400">
                You won't be charged yet. Dates and payment summary are chosen next.
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

