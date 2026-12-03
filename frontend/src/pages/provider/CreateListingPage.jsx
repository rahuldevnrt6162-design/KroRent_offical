import React, { useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { categoryService } from '../../services/categoryService';
import { listingService } from '../../services/listingService';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { ArrowRight, Plus, Trash2, CheckCircle2, AlertCircle } from 'lucide-react';

export const CreateListingPage = () => {
  const [searchParams] = useSearchParams();
  const initialCatId = searchParams.get('categoryId') || '';
  const navigate = useNavigate();

  const { data: categoriesRes } = useQuery({
    queryKey: ['categories'],
    queryFn: () => categoryService.getAll(),
  });

  const categories = categoriesRes?.data || [];

  const [categoryId, setCategoryId] = useState(initialCatId);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [pricingType, setPricingType] = useState('DAILY');
  const [basePrice, setBasePrice] = useState('');
  const [securityDeposit, setSecurityDeposit] = useState('0');
  const [city, setCity] = useState('');
  const [serviceArea, setServiceArea] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [images, setImages] = useState([
    { url: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=800', isPrimary: true },
  ]);

  // Category specific attributes
  const [brand, setBrand] = useState('');
  const [model, setModel] = useState('');
  const [skills, setSkills] = useState('');
  const [experience, setExperience] = useState('');
  const [propertyType, setPropertyType] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');

  const handleAddImage = () => {
    if (imageUrl) {
      setImages([...images, { url: imageUrl, isPrimary: false }]);
      setImageUrl('');
    }
  };

  const handleRemoveImage = (index) => {
    setImages(images.filter((_, idx) => idx !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!categoryId) {
      setServerError('Please select a category');
      return;
    }
    if (images.length === 0) {
      setServerError('Please provide at least one photo URL');
      return;
    }

    setIsSubmitting(true);
    setServerError('');

    const attributes = {
      ...(brand ? { brand } : {}),
      ...(model ? { model } : {}),
      ...(skills ? { skills: skills.split(',').map((s) => s.trim()) } : {}),
      ...(experience ? { experienceYears: parseInt(experience, 10) } : {}),
      ...(propertyType ? { propertyType } : {}),
    };

    try {
      const res = await listingService.create({
        categoryId,
        title,
        description,
        pricingType,
        basePrice: parseFloat(basePrice),
        securityDeposit: parseFloat(securityDeposit || 0),
        city,
        serviceArea,
        attributes,
        images,
      });

      if (res?.data) {
        navigate('/provider/listings');
      }
    } catch (err) {
      setServerError(err.message || 'Error creating listing. Please check required fields.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <DashboardLayout role="PROVIDER">
      <div className="max-w-4xl mx-auto space-y-8">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-blue-600">Partner Listing Studio</span>
          <h1 className="text-2xl sm:text-3xl font-black text-blue-950 mt-1">Publish New Service / Rental</h1>
          <p className="text-slate-500 text-sm mt-1">Fill in the details to start receiving bookings from verified customers.</p>
        </div>

        {serverError && (
          <div className="p-4 rounded-xl bg-red-50 text-red-600 text-xs font-semibold flex items-center space-x-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{serverError}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 space-y-6">
          {/* Category */}
          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1">Service Category *</label>
            <select
              required
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select Category</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          {/* Title & Description */}
          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1">Listing Title *</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Maruti Swift Dzire Automatic 2023 or Certified Master Electrician"
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1">Detailed Description *</label>
            <textarea
              rows="4"
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe condition, specifications, terms, inclusions, or qualifications..."
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
            ></textarea>
          </div>

          {/* Pricing & Deposit */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">Pricing Model *</label>
              <select
                value={pricingType}
                onChange={(e) => setPricingType(e.target.value)}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="HOURLY">Per Hour</option>
                <option value="DAILY">Per Day</option>
                <option value="WEEKLY">Per Week</option>
                <option value="MONTHLY">Per Month</option>
                <option value="FIXED">Fixed Service Fee</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">Base Rental Price (₹) *</label>
              <input
                type="number"
                required
                min="1"
                value={basePrice}
                onChange={(e) => setBasePrice(e.target.value)}
                placeholder="2500"
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">Security Deposit (₹)</label>
              <input
                type="number"
                min="0"
                value={securityDeposit}
                onChange={(e) => setSecurityDeposit(e.target.value)}
                placeholder="0"
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Location */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">Primary City *</label>
              <input
                type="text"
                required
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="e.g. Mumbai or Delhi"
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">Service Area / Neighborhood</label>
              <input
                type="text"
                value={serviceArea}
                onChange={(e) => setServiceArea(e.target.value)}
                placeholder="e.g. Bandra, Andheri & Juhu"
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Category Attributes Helper */}
          <div className="border-t border-slate-100 pt-6">
            <h3 className="text-sm font-bold text-blue-950 mb-3">Optional Attributes & Specifications</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="text-[11px] font-bold text-slate-600 block mb-1">Brand (Vehicle/Tool)</label>
                <input
                  type="text"
                  value={brand}
                  onChange={(e) => setBrand(e.target.value)}
                  placeholder="e.g. Hyundai or Bosch"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-600 block mb-1">Model / Specs</label>
                <input
                  type="text"
                  value={model}
                  onChange={(e) => setModel(e.target.value)}
                  placeholder="e.g. 2023 SX Turbo or 800W"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-600 block mb-1">Skills (Worker / Pro)</label>
                <input
                  type="text"
                  value={skills}
                  onChange={(e) => setSkills(e.target.value)}
                  placeholder="e.g. Wiring, Inverter, MCB"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs"
                />
              </div>
            </div>
          </div>

          {/* Images */}
          <div className="border-t border-slate-100 pt-6">
            <h3 className="text-sm font-bold text-blue-950 mb-3">Item / Service Photos *</h3>
            <div className="flex gap-2 mb-4">
              <input
                type="url"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder="Paste Image URL (Unsplash or CDN link)..."
                className="flex-1 px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium"
              />
              <button
                type="button"
                onClick={handleAddImage}
                className="px-4 py-2 bg-blue-600 text-white rounded-xl text-xs font-bold flex items-center space-x-1"
              >
                <Plus className="w-4 h-4" />
                <span>Add Image</span>
              </button>
            </div>

            <div className="flex flex-wrap gap-3">
              {images.map((img, idx) => (
                <div key={idx} className="relative w-24 h-24 rounded-xl overflow-hidden border border-slate-200 group">
                  <img src={img.url} alt="" className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={() => handleRemoveImage(idx)}
                    className="absolute top-1 right-1 p-1 bg-red-600 text-white rounded-md opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                  {img.isPrimary && (
                    <span className="absolute bottom-1 left-1 bg-blue-600 text-white text-[9px] font-bold px-1.5 py-0.5 rounded">
                      Cover
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-sm rounded-xl shadow-md transition-all flex items-center justify-center space-x-2 disabled:opacity-50"
          >
            <span>{isSubmitting ? 'Publishing...' : 'Publish Service Listing'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      </div>
    </DashboardLayout>
  );
};

