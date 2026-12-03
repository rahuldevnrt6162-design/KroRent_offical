import React from 'react';
import { Link } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { listingService } from '../../services/listingService';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { PlusCircle, Star, MapPin, Eye, Trash2, Edit3 } from 'lucide-react';

export const ProviderListingsPage = () => {
  const queryClient = useQueryClient();

  const { data: listingsRes, isLoading } = useQuery({
    queryKey: ['provider-my-listings'],
    queryFn: () => listingService.getMyListings(),
  });

  const listings = listingsRes?.data || [];

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to archive this listing?')) {
      await listingService.delete(id);
      queryClient.invalidateQueries(['provider-my-listings']);
    }
  };

  return (
    <DashboardLayout role="PROVIDER">
      <div className="space-y-6 max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black text-blue-950">My Service Listings</h1>
            <p className="text-xs text-slate-400 mt-1">Manage pricing, availability and inventory.</p>
          </div>
          <Link
            to="/provider/listings/create"
            className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-xs transition-colors flex items-center space-x-1.5 shrink-0"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Add New Listing</span>
          </Link>
        </div>

        {isLoading ? (
          <div className="bg-white p-12 text-center text-slate-400 text-sm rounded-2xl border border-slate-200">
            Loading your listings...
          </div>
        ) : listings.length === 0 ? (
          <div className="bg-white p-12 text-center rounded-2xl border border-slate-200 max-w-md mx-auto my-12">
            <h3 className="text-lg font-bold text-blue-950">No Listings Created Yet</h3>
            <p className="text-xs text-slate-500 mt-1">Start offering your services or rental equipment on KroRent.</p>
            <Link
              to="/provider/listings/create"
              className="mt-4 inline-block px-5 py-2.5 bg-blue-600 text-white font-bold text-xs rounded-xl"
            >
              Create Your First Listing
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {listings.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden flex flex-col justify-between hover:border-blue-300 transition-all group"
              >
                <div>
                  <div className="relative h-44 bg-slate-100 overflow-hidden">
                    <img
                      src={item.images?.[0]?.url || 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=800'}
                      alt=""
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                    <span className="absolute top-3 left-3 bg-white/95 text-blue-950 text-[11px] font-bold px-2.5 py-0.5 rounded-full shadow-xs">
                      {item.category?.name}
                    </span>
                    <span className="absolute top-3 right-3 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700">
                      {item.status}
                    </span>
                  </div>

                  <div className="p-5">
                    <h3 className="font-bold text-slate-900 text-base leading-snug line-clamp-2">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-400 mt-1 flex items-center">
                      <MapPin className="w-3.5 h-3.5 mr-1" />
                      {item.city}
                    </p>

                    <div className="mt-4 flex items-center justify-between text-xs font-semibold text-slate-600">
                      <span>Total Bookings:</span>
                      <span className="font-bold text-slate-800">{item._count?.bookings || 0}</span>
                    </div>
                  </div>
                </div>

                <div className="p-5 pt-0">
                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-slate-400 block">Rate</span>
                      <span className="font-black text-blue-950 text-base">
                        ₹{Number(item.basePrice).toLocaleString()}{' '}
                        <span className="text-xs font-semibold text-slate-400">/{item.pricingType?.toLowerCase()}</span>
                      </span>
                    </div>

                    <div className="flex items-center space-x-1.5">
                      <Link
                        to={`/listings/${item.slug || item.id}`}
                        target="_blank"
                        className="p-2 text-slate-500 hover:text-blue-600 rounded-lg hover:bg-slate-50"
                        title="View Public Listing"
                      >
                        <Eye className="w-4 h-4" />
                      </Link>
                      <button
                        onClick={() => handleDelete(item.id)}
                        className="p-2 text-slate-400 hover:text-red-600 rounded-lg hover:bg-red-50"
                        title="Archive Listing"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

