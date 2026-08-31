import React, { useState } from 'react';
import { usePujaConnect } from '../../context/PujaConnectContext';
import { Calendar, Plus, Trash2, Clock, MapPin, Handshake, CheckCircle2 } from 'lucide-react';

export const EventManager = () => {
  const { events, addEvent, deleteEvent, committees } = usePujaConnect();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [form, setForm] = useState({
    committeeId: committees[0]?.id || 'puj-001',
    committeeName: committees[0]?.name || 'City Centre Sarbojanin Durga Puja',
    eventName: "",
    date: "2026-10-18",
    startTime: "07:00 PM",
    endTime: "09:30 PM",
    venue: "Main Stage Lawn",
    description: "",
    sponsorName: "ABC Jewellery Durgapur",
    image: "https://images.unsplash.com/photo-1604537529481-157455b84ea6?auto=format&fit=crop&w=800&q=80"
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const comm = committees.find(c => c.id === form.committeeId);
    addEvent({
      ...form,
      committeeName: comm ? comm.name : form.committeeName
    });
    setIsModalOpen(false);
  };

  return (
    <div className="max-w-[1600px] mx-auto p-4 sm:p-6 space-y-6 font-sans">
      
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-200 pb-4 gap-4">
        <div>
          <span className="text-xs font-semibold text-rose-600 uppercase tracking-wider block font-heading">FESTIVAL PROGRAMME SCHEDULE</span>
          <h1 className="font-heading text-3xl font-extrabold text-slate-900">
            Puja Event Manager ({events.length})
          </h1>
          <p className="text-xs text-slate-500 mt-1">Manage cultural programmes, Dhunuchi dance, Aarti & Bhog events auto-synced to public pages</p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="px-6 py-3 rounded-full bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs uppercase tracking-wider transition shadow-lg flex items-center space-x-2 shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>ADD NEW EVENT</span>
        </button>
      </div>

      {/* Events Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {events.map(evt => (
          <div key={evt.id} className="saas-card rounded-3xl overflow-hidden shadow-md border border-slate-200 flex flex-col justify-between">
            <div className="h-44 relative bg-slate-900 overflow-hidden">
              <img src={evt.image} alt="" className="w-full h-full object-cover opacity-80" />
              <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-slate-900/80 backdrop-blur-sm text-amber-300 font-bold text-[10px] uppercase">
                📅 {evt.date} • {evt.startTime}
              </div>

              <button
                onClick={() => deleteEvent(evt.id)}
                className="absolute top-3 right-3 p-1.5 rounded-full bg-rose-600 text-white hover:bg-rose-700 transition"
                title="Delete Event"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
              <div className="space-y-2">
                <span className="text-[10px] text-slate-400 font-bold uppercase">{evt.committeeName}</span>
                <h3 className="font-heading font-extrabold text-lg text-slate-900 leading-snug">{evt.eventName}</h3>
                <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">{evt.description}</p>
                <div className="flex items-center space-x-1 text-slate-600 text-xs font-medium">
                  <MapPin className="w-3.5 h-3.5 text-indigo-600" />
                  <span>Venue: {evt.venue}</span>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="text-slate-400 font-medium">Sponsor:</span>
                <span className="font-extrabold text-rose-600">{evt.sponsorName}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add Event Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-md flex items-center justify-center p-4 font-sans">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 space-y-4 shadow-2xl border border-slate-200 text-slate-900 text-xs">
            <h3 className="font-heading font-extrabold text-xl">Create New Puja Event</h3>
            <form onSubmit={handleSubmit} className="space-y-3">
              <div>
                <label className="text-slate-600 font-bold block mb-1">Puja Committee *</label>
                <select
                  value={form.committeeId}
                  onChange={(e) => setForm({ ...form, committeeId: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 font-semibold"
                >
                  {committees.map(c => (
                    <option key={c.id} value={c.id}>{c.name} ({c.area})</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-slate-600 font-bold block mb-1">Event Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Grand Dhunuchi Dance Competition"
                  value={form.eventName}
                  onChange={(e) => setForm({ ...form, eventName: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-slate-600 font-bold block mb-1">Date *</label>
                  <input
                    type="date"
                    required
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5"
                  />
                </div>
                <div>
                  <label className="text-slate-600 font-bold block mb-1">Start Time *</label>
                  <input
                    type="text"
                    required
                    placeholder="07:30 PM"
                    value={form.startTime}
                    onChange={(e) => setForm({ ...form, startTime: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5"
                  />
                </div>
              </div>

              <div>
                <label className="text-slate-600 font-bold block mb-1">Venue & Description</label>
                <input
                  type="text"
                  placeholder="Main Stage Lawn"
                  value={form.venue}
                  onChange={(e) => setForm({ ...form, venue: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 mb-2"
                />
                <textarea
                  rows={2}
                  placeholder="Event details..."
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5"
                />
              </div>

              <div>
                <label className="text-slate-600 font-bold block mb-1">Event Sponsor Name</label>
                <input
                  type="text"
                  placeholder="ABC Jewellery Durgapur"
                  value={form.sponsorName}
                  onChange={(e) => setForm({ ...form, sponsorName: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-semibold text-rose-600"
                />
              </div>

              <div className="pt-3 flex justify-end space-x-2">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 rounded-full bg-slate-100 text-slate-700">Cancel</button>
                <button type="submit" className="px-6 py-2.5 rounded-full bg-rose-600 text-white font-bold uppercase">Save Event</button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
