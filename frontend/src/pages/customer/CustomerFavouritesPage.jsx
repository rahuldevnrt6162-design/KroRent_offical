import React from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import apiClient from '../../services/api';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Heart, Star, MapPin, ArrowRight } from 'lucide-react';

export const CustomerFavouritesPage = () => {
  const { data: favRes, isLoading } = useQuery({
    queryKey: ['my-favourites'],
    queryFn: () => apiClient.get('/favourites/my'),
  });

  const favourites = favRes?.data || [];

  return (
    <DashboardLayout role="CUSTOMER">
      <div className="space-y-6 max-w-7xl mx-auto">
        <div>
          <h1 className="text-2xl font-black text-blue-950">Saved Favourites</h1>
          <p className="text-xs text-slate-400 mt-1">Quick access to listings you've bookmarked.</p>
        </div>

        {isLoading ? (
          <div className="p-12 text-center text-slate-400 text-sm">Loading favourites...</div>
        ) : favourites.length === 0 ? (
          <div className="bg-white p-12 text-center rounded-2xl border border-slate-200 max-w-md mx-auto my-12">
            <Heart className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-blue-950">No Favourites Yet</h3>
            <p className="text-xs text-slate-500 mt-1">Bookmark services or rentals to find them easily later.</p>
            <Link
              to="/services"
              className="mt-4 inline-block px-5 py-2.5 bg-blue-600 text-white font-bold text-xs rounded-xl"
            >
              Explore Services
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {favourites.map((fav) => {
              const item = fav.listing;
              if (!item) return null;
              return (
                <div key={fav.id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden group">
                  <div className="h-44 bg-slate-100 overflow-hidden">
                    <img
                      src={item.images?.[0]?.url || 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=800'}
                      alt=""
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                  </div>
                  <div className="p-5">
                    <h4 className="font-bold text-slate-900 text-sm line-clamp-1">{item.title}</h4>
                    <p className="text-xs text-slate-400 mt-1">{item.city}</p>
                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                      <span className="font-extrabold text-blue-950 text-sm">₹{Number(item.basePrice).toLocaleString()}</span>
                      <Link
                        to={`/listings/${item.slug || item.id}`}
                        className="px-3 py-1.5 bg-blue-600 text-white rounded-lg text-xs font-bold"
                      >
                        Book Now
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

