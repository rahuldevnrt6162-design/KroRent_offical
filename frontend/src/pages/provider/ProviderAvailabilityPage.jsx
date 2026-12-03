import React, { useState } from 'react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Clock, CheckCircle2 } from 'lucide-react';

export const ProviderAvailabilityPage = () => {
  const [days, setDays] = useState([
    { day: 'Monday', active: true, start: '09:00', end: '19:00' },
    { day: 'Tuesday', active: true, start: '09:00', end: '19:00' },
    { day: 'Wednesday', active: true, start: '09:00', end: '19:00' },
    { day: 'Thursday', active: true, start: '09:00', end: '19:00' },
    { day: 'Friday', active: true, start: '09:00', end: '19:00' },
    { day: 'Saturday', active: true, start: '10:00', end: '20:00' },
    { day: 'Sunday', active: false, start: '10:00', end: '18:00' },
  ]);

  const [saved, setSaved] = useState(false);

  const toggleDay = (idx) => {
    const updated = [...days];
    updated[idx].active = !updated[idx].active;
    setDays(updated);
  };

  const handleSave = (e) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <DashboardLayout role="PROVIDER">
      <div className="max-w-4xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-black text-blue-950">Operating Hours & Availability</h1>
          <p className="text-xs text-slate-400 mt-1">Configure your working days and daily hours for booking scheduling.</p>
        </div>

        {saved && (
          <div className="p-4 rounded-xl bg-emerald-50 text-emerald-700 text-xs font-bold flex items-center">
            <CheckCircle2 className="w-4 h-4 mr-2" /> Working schedule saved successfully!
          </div>
        )}

        <form onSubmit={handleSave} className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 space-y-4">
          <div className="space-y-3">
            {days.map((item, idx) => (
              <div
                key={item.day}
                className={`p-4 rounded-xl border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 transition-colors ${
                  item.active ? 'bg-white border-slate-200' : 'bg-slate-50 border-slate-100 opacity-60'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    checked={item.active}
                    onChange={() => toggleDay(idx)}
                    className="w-4 h-4 text-blue-600 rounded"
                  />
                  <span className="text-sm font-bold text-slate-900">{item.day}</span>
                </div>

                {item.active ? (
                  <div className="flex items-center space-x-2 text-xs">
                    <span className="text-slate-400 font-semibold">From</span>
                    <input
                      type="time"
                      value={item.start}
                      onChange={(e) => {
                        const upd = [...days];
                        upd[idx].start = e.target.value;
                        setDays(upd);
                      }}
                      className="px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg font-bold"
                    />
                    <span className="text-slate-400 font-semibold">To</span>
                    <input
                      type="time"
                      value={item.end}
                      onChange={(e) => {
                        const upd = [...days];
                        upd[idx].end = e.target.value;
                        setDays(upd);
                      }}
                      className="px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg font-bold"
                    />
                  </div>
                ) : (
                  <span className="text-xs font-semibold text-slate-400">Unavailable / Blocked</span>
                )}
              </div>
            ))}
          </div>

          <button
            type="submit"
            className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-xs mt-4"
          >
            Save Availability Schedule
          </button>
        </form>
      </div>
    </DashboardLayout>
  );
};

