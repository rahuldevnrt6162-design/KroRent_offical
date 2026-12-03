import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Home,
  Users,
  Store
} from 'lucide-react';

export const OnboardingPage = () => {
  const [slide, setSlide] = useState(0);
  const navigate = useNavigate();

  const slides = [
    {
      id: 1,
      badge: 'Onboarding (1/3)',
      title: 'Rent Anything',
      description: 'Vehicles, home items, hotels, flats and more.',
      icon: Home,
      iconColor: 'bg-blue-100 text-blue-600',
      image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=600&q=80',
    },
    {
      id: 2,
      badge: 'Onboarding (2/3)',
      title: 'Hire Trusted People',
      description: 'Workers, drivers and caretakers for your everyday needs.',
      icon: Users,
      iconColor: 'bg-amber-100 text-amber-600',
      image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=600&q=80',
    },
    {
      id: 3,
      badge: 'Onboarding (3/3)',
      title: 'List & Earn',
      description: 'List your vehicle, items, property or services.',
      icon: Store,
      iconColor: 'bg-emerald-100 text-emerald-600',
      image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=600&q=80',
    },
  ];

  const current = slides[slide];

  const handleNext = () => {
    if (slide < slides.length - 1) {
      setSlide(slide + 1);
    } else {
      navigate('/login');
    }
  };

  const handlePrev = () => {
    if (slide > 0) {
      setSlide(slide - 1);
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col justify-between p-6 sm:p-10 font-sans max-w-md mx-auto w-full">
      {/* Top Header */}
      <div className="flex items-center justify-between w-full">
        <button
          onClick={handlePrev}
          disabled={slide === 0}
          className={`p-2 rounded-xl text-slate-600 hover:bg-slate-100 transition-colors ${slide === 0 ? 'invisible' : ''
            }`}
        >
          <ArrowLeft className="w-5 h-5" />
        </button>

        <span className="text-xs font-bold text-slate-400 tracking-wider">
          {current.badge}
        </span>

        <Link
          to="/login"
          className="text-xs font-bold text-blue-600 hover:text-blue-700 px-3 py-1.5 rounded-lg hover:bg-blue-50 transition-colors"
        >
          Skip
        </Link>
      </div>

      {/* Slide Illustration & Content */}
      <div className="my-auto py-8 text-center space-y-6">
        <div className="relative mx-auto w-64 h-64 sm:w-72 sm:h-72 rounded-3xl overflow-hidden shadow-lg border border-slate-100 bg-slate-50">
          <img
            src={current.image}
            alt={current.title}
            className="w-full h-full object-cover transition-all duration-500 transform hover:scale-105"
          />
        </div>

        <div className="space-y-2 max-w-xs mx-auto">
          <h2 className="text-2xl sm:text-3xl font-black text-blue-950 tracking-tight">
            {current.title}
          </h2>
          <p className="text-sm text-slate-500 font-medium leading-relaxed">
            {current.description}
          </p>
        </div>

        {/* Dots indicator */}
        <div className="flex items-center justify-center space-x-2 pt-4">
          {slides.map((_, idx) => (
            <div
              key={idx}
              className={`h-2 rounded-full transition-all duration-300 ${slide === idx ? 'w-8 bg-blue-600' : 'w-2 bg-slate-200'
                }`}
            />
          ))}
        </div>
      </div>

      {/* Bottom CTA Button */}
      <div className="w-full pt-4">
        <button
          onClick={handleNext}
          className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-sm rounded-2xl shadow-md shadow-blue-500/25 transition-all flex items-center justify-center space-x-2"
        >
          <span>{slide === slides.length - 1 ? 'Get Started' : 'Next'}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default OnboardingPage;
