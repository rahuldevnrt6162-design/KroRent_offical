import React, { useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { categoryService } from '../../services/categoryService';
import { listingService } from '../../services/listingService';
import { Navbar } from '../../components/layout/Navbar';
import { Footer } from '../../components/layout/Footer';
import { 
  Search, 
  MapPin, 
  SlidersHorizontal, 
  Star, 
  Filter, 
  Check,
  Building,
  Car,
  Bike,
  Briefcase
} from 'lucide-react';

export const ServicesPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get('category') || '';
  const searchParam = searchParams.get('search') || '';
  const cityParam = searchParams.get('city') || '';

  const [search, setSearch] = useState(searchParam);
  const [selectedCategory, setSelectedCategory] = useState(categoryParam);
  const [selectedCity, setSelectedCity] = useState(cityParam);
  const [pricingType, setPricingType] = useState('');
  const [sortBy, setSortBy] = useState('createdAt_desc');

  // Categories
  const { data: categoriesRes } = useQuery({
    queryKey: ['categories'],
    queryFn: () => categoryService.getAll(),
  });

  // Listings
  const { data: listingsRes, isLoading } = useQuery({
    queryKey: ['listings', selectedCategory, search, selectedCity, pricingType, sortBy],
    queryFn: () =>
      listingService.getAll({
        category: selectedCategory || undefined,
        search: search || undefined,
        city: selectedCity || undefined,
        pricingType: pricingType || undefined,
        sort: sortBy,
      }),
  });

  const categories = categoriesRes?.data || [];
  const listings = listingsRes?.data || [];
  const total = listingsRes?.meta?.total || listings.length;

  const handleFilterSubmit = (e) => {
    e.preventDefault();
    const newParams = new URLSearchParams();
    if (search) newParams.set('search', search);
    if (selectedCategory) newParams.set('category', selectedCategory);
    if (selectedCity) newParams.set('city', selectedCity);
    setSearchParams(newParams);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />

      {/* Header bar */}
      <div className="bg-white border-b border-slate-200/80 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-black text-blue-950">Marketplace Services & Rentals</h1>
          <p className="text-slate-500 text-sm mt-1">
            Browse verified listings across vehicles, bikes, power equipment, daily workers, and accommodations.
          </p>

          {/* Filter Bar */}
          <form onSubmit={handleFilterSubmit} className="mt-6 grid grid-cols-1 sm:grid-cols-4 gap-3">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
              <input
                type="text"
                placeholder="Search by keywords..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
              />
            </div>

            <div>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium text-slate-700"
              >
                <option value="">All Categories</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.slug}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <select
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium text-slate-700"
              >
                <option value="">All Cities</option>
                <option value="Ranchi">Ranchi, Jharkhand</option>
                <option value="Delhi">Delhi NCR</option>
                <option value="Mumbai">Mumbai</option>
                <option value="Bengaluru">Bengaluru</option>
                <option value="Goa">Goa</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-xl shadow-xs transition-colors"
            >
              Apply Filters
            </button>
          </form>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1">
        <div className="flex items-center justify-between mb-6">
          <p className="text-sm font-semibold text-slate-600">
            Showing <span className="font-bold text-blue-950">{total}</span> listings
          </p>

          <div className="flex items-center space-x-2">
            <span className="text-xs font-semibold text-slate-500">Sort by:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 focus:outline-none"
            >
              <option value="createdAt_desc">Newest First</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
              <option value="rating_desc">Highest Rated</option>
            </select>
          </div>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="bg-white rounded-2xl p-4 border border-slate-200 animate-pulse">
                <div className="h-48 bg-slate-200 rounded-xl mb-4"></div>
                <div className="h-4 bg-slate-200 rounded w-3/4 mb-2"></div>
                <div className="h-4 bg-slate-200 rounded w-1/2 mb-4"></div>
                <div className="h-6 bg-slate-200 rounded w-1/3"></div>
              </div>
            ))}
          </div>
        ) : listings.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center border border-slate-200 max-w-lg mx-auto my-12">
            <div className="w-16 h-16 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mx-auto mb-4 font-bold text-2xl">
              !
            </div>
            <h3 className="text-xl font-bold text-blue-950">No Listings Found</h3>
            <p className="text-slate-500 text-sm mt-1">
              Try adjusting your search filters, category, or location.
            </p>
            <button
              onClick={() => {
                setSearch('');
                setSelectedCategory('');
                setSelectedCity('');
                setSearchParams({});
              }}
              className="mt-6 px-6 py-2.5 bg-blue-600 text-white font-bold text-sm rounded-xl hover:bg-blue-700"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {listings.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl border border-slate-200 hover:border-blue-300 hover:shadow-lg transition-all overflow-hidden flex flex-col group"
              >
                <div className="relative h-52 bg-slate-100 overflow-hidden">
                  <img
                    src={item.images?.[0]?.url || 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=800'}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute top-3 left-3 bg-white/95 text-blue-950 font-bold text-xs px-2.5 py-1 rounded-full shadow-xs">
                    {item.category?.name}
                  </span>
                  <span className="absolute bottom-3 right-3 bg-slate-900/80 text-white font-bold text-xs px-2.5 py-1 rounded-lg backdrop-blur-xs flex items-center">
                    <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400 mr-1" />
                    {item.ratingAverage || 5.0}
                  </span>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center text-xs text-slate-400 font-medium mb-1.5">
                      <MapPin className="w-3.5 h-3.5 mr-1" />
                      <span>{item.city}</span>
                      {item.serviceArea && <span> • {item.serviceArea}</span>}
                    </div>
                    <h3 className="font-bold text-slate-900 text-base leading-snug line-clamp-2 group-hover:text-blue-600 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-slate-500 text-xs mt-2 line-clamp-2 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
                    <div>
                      <span className="text-[11px] text-slate-400 font-medium block">Price</span>
                      <div className="text-lg font-black text-blue-950">
                        ₹{Number(item.basePrice).toLocaleString()}{' '}
                        <span className="text-xs font-semibold text-slate-500">
                          /{item.pricingType?.toLowerCase() || 'day'}
                        </span>
                      </div>
                    </div>

                    <Link
                      to={`/listings/${item.slug || item.id}`}
                      className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold shadow-xs transition-colors"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

