import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { categoryService } from '../../services/categoryService';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { PlusCircle, Layers, CheckCircle2 } from 'lucide-react';

export const AdminCategoriesPage = () => {
  const queryClient = useQueryClient();
  const [showAddModal, setShowAddModal] = useState(false);
  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [type, setType] = useState('OTHER');
  const [description, setDescription] = useState('');

  const { data: categoriesRes, isLoading } = useQuery({
    queryKey: ['categories'],
    queryFn: () => categoryService.getAll(),
  });

  const categories = categoriesRes?.data || [];

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await categoryService.create({
        name,
        slug: slug || name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        type,
        description,
      });
      setShowAddModal(false);
      setName('');
      setSlug('');
      setDescription('');
      queryClient.invalidateQueries(['categories']);
    } catch (err) {
      alert('Error creating category: ' + err.message);
    }
  };

  return (
    <DashboardLayout role="ADMIN">
      <div className="space-y-6 max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black text-blue-950">Marketplace Categories</h1>
            <p className="text-xs text-slate-400 mt-1">Configure active rental categories and metadata.</p>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl flex items-center space-x-1.5"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Add Category</span>
          </button>
        </div>

        {showAddModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs">
            <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl border border-slate-200">
              <h3 className="text-xl font-bold text-blue-950 mb-4">Add Service Category</h3>
              <form onSubmit={handleCreate} className="space-y-4">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Category Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Drone Rentals"
                    className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Category Type</label>
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value)}
                    className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium"
                  >
                    <option value="VEHICLE">VEHICLE</option>
                    <option value="BIKE">BIKE</option>
                    <option value="HOME_EQUIPMENT">HOME_EQUIPMENT</option>
                    <option value="DAILY_WORKER">DAILY_WORKER</option>
                    <option value="SKILLED_PRO">SKILLED_PRO</option>
                    <option value="DRIVER_CARETAKER">DRIVER_CARETAKER</option>
                    <option value="ACCOMMODATION">ACCOMMODATION</option>
                    <option value="OTHER">OTHER</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Description</label>
                  <textarea
                    rows="3"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Category overview..."
                    className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium"
                  ></textarea>
                </div>
                <div className="flex space-x-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="flex-1 py-2 bg-slate-100 text-slate-700 rounded-xl text-xs font-bold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-2 bg-blue-600 text-white rounded-xl text-xs font-bold"
                  >
                    Create
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {categories.map((c) => (
            <div key={c.id} className="bg-white p-6 rounded-2xl border border-slate-200 space-y-2">
              <span className="text-[10px] font-bold text-blue-600 uppercase tracking-wider">{c.type}</span>
              <h3 className="font-bold text-slate-900 text-base">{c.name}</h3>
              <p className="text-xs text-slate-500 line-clamp-2">{c.description}</p>
              <div className="pt-2 text-xs font-semibold text-slate-400">
                Active Listings: {c.listingCount || 0}
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};

