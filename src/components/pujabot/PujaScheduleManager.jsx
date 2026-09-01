import React, { useState } from 'react';
import { usePujaConnect } from '../../context/PujaConnectContext';
import { Calendar, Plus, Trash2, Edit3, Clock, MapPin, CheckCircle2, Sparkles } from 'lucide-react';

export const PujaScheduleManager = () => {
  const { selectedCommittee, events, addEvent, deleteEvent, updateEvent } = usePujaConnect();
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    eventName: "",
    date: "18 October 2026",
    startTime: "07:30 PM",
    endTime: "09:30 PM",
    venue: "Main Stage Lawn",
    description: ""
  });

  const commEvents = events.filter(e => e.committeeId === selectedCommittee.id);

  const handleOpenAdd = () => {
    setEditingId(null);
    setForm({
      eventName: "",
      date: "18 October 2026",
      startTime: "07:30 PM",
      endTime: "09:30 PM",
      venue: "Main Stage Lawn",
      description: ""
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (evt) => {
    setEditingId(evt.id);
    setForm({
      eventName: evt.eventName,
      date: evt.date,
      startTime: evt.startTime,
      endTime: evt.endTime,
      venue: evt.venue,
      description: evt.description
    });
    setIsModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      updateEvent(editingId, form);
    } else {
      addEvent(form);
    }
    setIsModalOpen(false);
  };

  return (
    <div className="max-w-[1600px] mx-auto p-4 sm:p-6 space-y-6 font-sans">
      
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-200 pb-4 gap-4">
        <div>
          <span className="text-xs font-bold text-rose-600 uppercase tracking-wider block font-heading">FESTIVAL SCHEDULE MANAGER</span>
          <h1 className="font-heading text-3xl font-extrabold text-slate-900">
            Puja Schedule & Cultural Events ({commEvents.length})
          </h1>
          <p className="text-xs text-slate-500 mt-1">Manage events for {selectedCommittee.name} — Chatbot immediately answers visitor schedule questions!</p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="px-6 py-3 rounded-full bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs uppercase tracking-wider transition shadow-lg flex items-center space-x-2 shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>➕ ADD EVENT SCHEDULE</span>
        </button>
      </div>

      {/* Events Table / Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {commEvents.map(evt => (
          <div key={evt.id} className="saas-card p-6 rounded-3xl space-y-4 border border-slate-200 shadow-md hover:shadow-xl transition flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="px-3 py-1 rounded-full bg-rose-50 text-rose-700 text-[10px] font-bold uppercase tracking-wider">
                  📅 {evt.date}
                </span>
                <span className="text-slate-500 font-mono font-bold text-xs">
                  ⏰ {evt.startTime} - {evt.endTime}
                </span>
              </div>

              <div>
                <h3 className="font-heading font-extrabold text-lg text-slate-900 leading-snug">{evt.eventName}</h3>
                <p className="text-xs text-slate-500 mt-1 line-clamp-2">{evt.description}</p>
              </div>

              <div className="p-3 bg-slate-50 rounded-2xl flex items-center space-x-1.5 text-xs text-slate-700">
                <MapPin className="w-4 h-4 text-indigo-600 shrink-0" />
                <span className="font-semibold">{evt.venue}</span>
              </div>
            </div>

            {/* Actions Bar */}
            <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
              <span className="text-[10px] font-bold text-emerald-600 uppercase flex items-center space-x-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>BOT KNOWLEDGE ACTIVE</span>
              </span>

              <div className="flex items-center space-x-2">
                <button
                  onClick={() => handleOpenEdit(evt)}
                  className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold transition"
                  title="Edit Event"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => deleteEvent(evt.id)}
                  className="p-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 font-bold transition"
                  title="Delete Event"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

          </div>
        ))}
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-md flex items-center justify-center p-4 font-sans">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl border border-slate-200 text-slate-900 text-xs">
            <h3 className="font-heading font-extrabold text-xl">{editingId ? 'Edit Event Schedule' : 'Add New Event Schedule'}</h3>
            
            <form onSubmit={handleSubmit} className="space-y-3 font-sans">
              <div>
                <label className="text-slate-700 font-bold block mb-1">Event Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Dhunuchi Dance Competition"
                  value={form.eventName}
                  onChange={(e) => setForm({ ...form, eventName: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-900 font-bold"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-slate-700 font-bold block mb-1">Date *</label>
                  <input
                    type="text"
                    required
                    placeholder="18 October 2026"
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5"
                  />
                </div>
                <div>
                  <label className="text-slate-700 font-bold block mb-1">Start Time *</label>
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
                <label className="text-slate-700 font-bold block mb-1">Venue Location</label>
                <input
                  type="text"
                  placeholder="Main Stage Lawn"
                  value={form.venue}
                  onChange={(e) => setForm({ ...form, venue: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5"
                />
              </div>

              <div>
                <label className="text-slate-700 font-bold block mb-1">Description</label>
                <textarea
                  rows={2}
                  placeholder="Details about the event..."
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5"
                />
              </div>

              <div className="pt-3 flex justify-end space-x-2">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 rounded-full bg-slate-100 text-slate-700 font-bold">Cancel</button>
                <button type="submit" className="px-6 py-2.5 rounded-full bg-rose-600 text-white font-bold uppercase">Save & Sync Bot</button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
