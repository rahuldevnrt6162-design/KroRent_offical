import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { categoryService } from '../../services/categoryService';
import { listingService } from '../../services/listingService';
import { Navbar } from '../../components/layout/Navbar';
import { Footer } from '../../components/layout/Footer';
import { 
  Car, 
  Bike, 
  Home, 
  Briefcase, 
  UserCheck, 
  Building2, 
  Search, 
  MapPin, 
  Star, 
  ShieldCheck, 
  Clock, 
  Zap, 
  ArrowRight,
  CheckCircle2,
  Calendar
} from 'lucide-react';

const iconMap = {
  Car: Car,
  Bike: Bike,
  Home: Home,
  Briefcase: Briefcase,
  UserCheck: UserCheck,
  Building2: Building2,
};

export const HomePage = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState('');

  // Fetch Categories
  const { data: categoriesRes, isLoading: loadingCategories } = useQuery({
    queryKey: ['categories'],
    queryFn: () => categoryService.getAll(),
  });

  // Fetch Featured Listings
  const { data: listingsRes, isLoading: loadingListings } = useQuery({
    queryKey: ['featured-listings'],
    queryFn: () => listingService.getAll({ featured: 'true', limit: 8 }),
  });

  const categories = categoriesRes?.data || [];
  const listings = listingsRes?.data || [];

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchQuery) params.set('search', searchQuery);
    if (selectedCity) params.set('city', selectedCity);
    navigate(`/services?${params.toString()}`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-b from-blue-50/70 via-sky-50/30 to-white pt-12 pb-20 lg:pt-20 lg:pb-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            {/* Tagline Badge */}
            <div className="inline-flex items-center space-x-2 bg-blue-100/80 text-blue-700 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-6">
              <Zap className="w-3.5 h-3.5 text-blue-600" />
              <span>Everything You Need in One Place</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-blue-950 tracking-tight leading-[1.15]">
              Rent, Hire & Book <br />
              <span className="text-blue-600">Anything Instantly</span>
            </h1>

            <p className="mt-5 text-lg sm:text-xl text-slate-600 font-normal max-w-2xl mx-auto">
              From self-drive cars, luxury bikes, and home tools to certified electricians, drivers, and holiday apartments.
            </p>

            {/* Comprehensive Search Bar */}
            <form
              onSubmit={handleSearch}
              className="mt-8 sm:mt-10 max-w-3xl mx-auto bg-white p-2.5 sm:p-3 rounded-2xl sm:rounded-full shadow-lg shadow-blue-900/5 border border-slate-200/80 flex flex-col sm:flex-row items-center gap-2"
            >
              <div className="flex-1 flex items-center px-4 w-full">
                <Search className="w-5 h-5 text-slate-400 mr-3 shrink-0" />
                <input
                  type="text"
                  placeholder="What are you looking for? (e.g. Creta, Plumber, Drill, Flat)"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full text-sm sm:text-base text-slate-800 placeholder-slate-400 bg-transparent focus:outline-none font-medium"
                />
              </div>

              <div className="hidden sm:block w-px h-8 bg-slate-200"></div>

              <div className="flex items-center px-4 w-full sm:w-auto shrink-0">
                <MapPin className="w-5 h-5 text-slate-400 mr-2 shrink-0" />
                <select
                  value={selectedCity}
                  onChange={(e) => setSelectedCity(e.target.value)}
                  className="text-sm font-semibold text-slate-700 bg-transparent focus:outline-none cursor-pointer"
                >
                  <option value="">All Locations</option>
                  <option value="Ranchi">Ranchi, Jharkhand</option>
                  <option value="Delhi">Delhi NCR</option>
                  <option value="Mumbai">Mumbai</option>
                  <option value="Bengaluru">Bengaluru</option>
                  <option value="Goa">Goa</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto px-8 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm sm:text-base rounded-xl sm:rounded-full shadow-md shadow-blue-500/25 transition-all flex items-center justify-center space-x-2 shrink-0"
              >
                <span>Search</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            {/* Quick stats banner */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-xs sm:text-sm font-semibold text-slate-500">
              <span className="flex items-center"><CheckCircle2 className="w-4 h-4 text-emerald-500 mr-1.5" /> Instant Confirmation</span>
              <span className="flex items-center"><CheckCircle2 className="w-4 h-4 text-emerald-500 mr-1.5" /> Verified Providers</span>
              <span className="flex items-center"><CheckCircle2 className="w-4 h-4 text-emerald-500 mr-1.5" /> Zero Cancellation Fee*</span>
            </div>
          </div>
        </div>
      </section>

      {/* ALL MARKETPLACE CATEGORIES */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600">Diverse Marketplace</span>
              <h2 className="text-3xl font-black text-blue-950 mt-1">Explore Service Categories</h2>
              <p className="text-slate-500 text-sm mt-1">Multi-service platform tailored for every personal and professional rental requirement.</p>
            </div>
            <Link
              to="/services"
              className="mt-4 md:mt-0 inline-flex items-center text-sm font-bold text-blue-600 hover:text-blue-700 group"
            >
              <span>View All Categories</span>
              <ArrowRight className="w-4 h-4 ml-1.5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6">
            {categories.map((cat) => {
              const Icon = iconMap[cat.icon] || Briefcase;
              return (
                <Link
                  key={cat.id}
                  to={`/services/${cat.slug}`}
                  className="group relative bg-slate-50/70 hover:bg-white rounded-2xl p-5 border border-slate-200/70 hover:border-blue-400 hover:shadow-xl hover:shadow-blue-900/5 transition-all text-center flex flex-col items-center justify-center min-h-[160px]"
                >
                  <div className="w-14 h-14 rounded-2xl bg-blue-100/70 text-blue-600 flex items-center justify-center mb-3 group-hover:bg-blue-600 group-hover:text-white transition-all shadow-xs">
                    <Icon className="w-7 h-7" />
                  </div>
                  <h3 className="font-bold text-slate-800 text-sm group-hover:text-blue-600 transition-colors leading-tight">
                    {cat.name}
                  </h3>
                  <span className="text-[11px] text-slate-400 font-medium mt-1">
                    {cat.listingCount || 0} listings
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* FEATURED MARKETPLACE LISTINGS */}
      <section className="py-16 sm:py-20 bg-slate-50/60 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600">Top Verified Picks</span>
              <h2 className="text-3xl font-black text-blue-950 mt-1">Featured across KroRent</h2>
              <p className="text-slate-500 text-sm mt-1">Inspected vehicles, verified tradesmen, tools, and holiday apartments.</p>
            </div>
            <Link
              to="/services"
              className="mt-4 md:mt-0 inline-flex items-center text-sm font-bold text-blue-600 hover:text-blue-700 group"
            >
              <span>Explore All Listings</span>
              <ArrowRight className="w-4 h-4 ml-1.5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {loadingListings ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="bg-white rounded-2xl p-4 border border-slate-100 animate-pulse">
                  <div className="h-44 bg-slate-200 rounded-xl mb-4"></div>
                  <div className="h-4 bg-slate-200 rounded w-3/4 mb-2"></div>
                  <div className="h-4 bg-slate-200 rounded w-1/2 mb-4"></div>
                  <div className="h-6 bg-slate-200 rounded w-1/3"></div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {listings.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl border border-slate-200/80 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-900/5 transition-all overflow-hidden flex flex-col group"
                >
                  {/* Image */}
                  <div className="relative h-48 bg-slate-100 overflow-hidden">
                    <img
                      src={item.images?.[0]?.url || 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=800'}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-xs text-blue-900 font-bold text-[11px] px-2.5 py-1 rounded-full shadow-xs">
                      {item.category?.name}
                    </span>
                    <span className="absolute bottom-3 right-3 bg-slate-900/80 text-white font-bold text-xs px-2.5 py-1 rounded-lg backdrop-blur-xs flex items-center">
                      <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400 mr-1" />
                      {item.ratingAverage || 5.0}
                    </span>
                  </div>

                  {/* Body */}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center text-xs text-slate-400 font-medium mb-1">
                        <MapPin className="w-3.5 h-3.5 mr-1" />
                        <span>{item.city || 'Verified Location'}</span>
                      </div>
                      <h4 className="font-bold text-slate-900 text-base line-clamp-2 leading-snug group-hover:text-blue-600 transition-colors">
                        {item.title}
                      </h4>
                    </div>

                    <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
                      <div>
                        <span className="text-[11px] text-slate-400 font-medium block">Starting from</span>
                        <div className="text-lg font-black text-blue-950">
                          ₹{Number(item.basePrice).toLocaleString()}{' '}
                          <span className="text-xs font-semibold text-slate-500">
                            /{item.pricingType?.toLowerCase() || 'day'}
                          </span>
                        </div>
                      </div>

                      <Link
                        to={`/listings/${item.slug || item.id}`}
                        className="px-3.5 py-2 bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white rounded-xl text-xs font-bold transition-colors"
                      >
                        Book Now
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* WHY CHOOSE KRORENT */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600">Platform Guarantee</span>
            <h2 className="text-3xl sm:text-4xl font-black text-blue-950 mt-1">Why People Trust KroRent</h2>
            <p className="text-slate-500 text-sm sm:text-base mt-2">
              A modern digital experience eliminating middlemen, hidden charges, and unreliable service providers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-blue-50/50 rounded-2xl p-8 border border-blue-100 text-left">
              <div className="w-12 h-12 rounded-xl bg-blue-600 text-white flex items-center justify-center mb-5 font-bold shadow-md shadow-blue-500/20">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-blue-950">Strict Identity & KYC Checks</h3>
              <p className="text-slate-600 text-sm mt-2 leading-relaxed">
                All daily wage workers, equipment suppliers, vehicle owners, and hosts undergo document validation before publishing.
              </p>
            </div>

            <div className="bg-sky-50/50 rounded-2xl p-8 border border-sky-100 text-left">
              <div className="w-12 h-12 rounded-xl bg-blue-600 text-white flex items-center justify-center mb-5 font-bold shadow-md shadow-blue-500/20">
                <Clock className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-blue-950">Real-Time Booking & Tracking</h3>
              <p className="text-slate-600 text-sm mt-2 leading-relaxed">
                Instant reservation, live date availability checks, and clear tracking from request to completed return.
              </p>
            </div>

            <div className="bg-blue-50/50 rounded-2xl p-8 border border-blue-100 text-left">
              <div className="w-12 h-12 rounded-xl bg-blue-600 text-white flex items-center justify-center mb-5 font-bold shadow-md shadow-blue-500/20">
                <Zap className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-blue-950">Escrow Security & Refund Guarantee</h3>
              <p className="text-slate-600 text-sm mt-2 leading-relaxed">
                Funds are held in secure escrow and released to providers only after delivery. Hassle-free refund resolution.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PROVIDER EARNING BANNER */}
      <section className="py-16 bg-gradient-to-r from-blue-900 to-blue-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-blue-300">Monetize Your Assets & Skills</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-1">Become a KroRent Partner</h2>
            <p className="text-blue-100 text-sm sm:text-base mt-2 max-w-xl">
              List your idle car, scooter, tools, or offer your professional services to thousands of verified customers in your area.
            </p>
          </div>
          <Link
            to="/register?mode=provider"
            className="px-8 py-4 bg-white text-blue-900 hover:bg-blue-50 font-extrabold text-base rounded-2xl shadow-lg transition-all shrink-0"
          >
            Start Earning Today →
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

