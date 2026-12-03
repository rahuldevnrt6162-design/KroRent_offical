import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { categoryService } from '../../services/categoryService';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { 
  Car, 
  Bike, 
  Home, 
  Briefcase, 
  UserCheck, 
  Building2, 
  ArrowRight 
} from 'lucide-react';

const iconMap = {
  Car,
  Bike,
  Home,
  Briefcase,
  UserCheck,
  Building2,
};

export const SelectCategoryPage = () => {
  const navigate = useNavigate();

  const { data: categoriesRes, isLoading } = useQuery({
    queryKey: ['categories'],
    queryFn: () => categoryService.getAll(),
  });

  const categories = categoriesRes?.data || [];

  return (
    <DashboardLayout role="PROVIDER">
      <div className="max-w-4xl mx-auto space-y-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-blue-600">Step 1 of 2</span>
          <h1 className="text-2xl sm:text-3xl font-black text-blue-950 mt-1">Select Service Category</h1>
          <p className="text-slate-500 text-sm mt-1">
            Choose what you are offering to display appropriate attributes and pricing models.
          </p>
        </div>

        {isLoading ? (
          <div className="p-12 text-center text-slate-400 text-sm">Loading service categories...</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {categories.map((cat) => {
              const Icon = iconMap[cat.icon] || Briefcase;
              return (
                <button
                  key={cat.id}
                  onClick={() => navigate(`/provider/listings/create?categoryId=${cat.id}`)}
                  className="bg-white p-6 rounded-2xl border border-slate-200 hover:border-blue-500 hover:shadow-lg transition-all text-left flex flex-col justify-between group"
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-bold text-slate-900 text-base group-hover:text-blue-600 transition-colors">
                      {cat.name}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed line-clamp-2">
                      {cat.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center text-xs font-bold text-blue-600">
                    <span>Continue with {cat.name}</span>
                    <ArrowRight className="w-3.5 h-3.5 ml-1" />
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

