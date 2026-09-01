import React, { useState } from 'react';
import { usePujaConnect } from '../../context/PujaConnectContext';
import { HelpCircle, Plus, Edit3, Trash2, CheckCircle2, Tag } from 'lucide-react';

export const FaqManager = () => {
  const { selectedCommittee, faqs, addFaq, updateFaq, deleteFaq } = usePujaConnect();
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    question: "",
    answer: "",
    category: "Timing"
  });

  const commFaqs = faqs.filter(f => f.committeeId === selectedCommittee.id);

  const handleOpenAdd = () => {
    setEditingId(null);
    setForm({ question: "", answer: "", category: "Timing" });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (faq) => {
    setEditingId(faq.id);
    setForm({
      question: faq.question,
      answer: faq.answer,
      category: faq.category
    });
    setIsModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      updateFaq(editingId, form);
    } else {
      addFaq(form);
    }
    setIsModalOpen(false);
  };

  return (
    <div className="max-w-[1600px] mx-auto p-4 sm:p-6 space-y-6 font-sans">
      
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-200 pb-4 gap-4">
        <div>
          <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider block font-heading">KNOWLEDGE BASE MANAGER</span>
          <h1 className="font-heading text-3xl font-extrabold text-slate-900">
            Frequently Asked Questions ({commFaqs.length})
          </h1>
          <p className="text-xs text-slate-500 mt-1">Manage verified FAQs for {selectedCommittee.name} — Chatbot instantly uses these answers!</p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="px-6 py-3 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs uppercase tracking-wider transition shadow-lg flex items-center space-x-2 shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>➕ ADD NEW FAQ</span>
        </button>
      </div>

      {/* FAQ Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {commFaqs.map(faq => (
          <div key={faq.id} className="saas-card p-6 rounded-3xl space-y-3 border border-slate-200 shadow-md hover:shadow-xl transition flex flex-col justify-between">
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 text-[10px] font-bold uppercase tracking-wider">
                  Category: {faq.category}
                </span>
                <span className="text-[10px] font-bold text-emerald-600 uppercase flex items-center space-x-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>BOT ACTIVE</span>
                </span>
              </div>

              <h3 className="font-heading font-extrabold text-base text-slate-900 leading-snug">
                Q: {faq.question}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 p-3 rounded-2xl border border-slate-100">
                A: {faq.answer}
              </p>
            </div>

            <div className="pt-2 border-t border-slate-100 flex justify-end space-x-2">
              <button
                onClick={() => handleOpenEdit(faq)}
                className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold transition"
                title="Edit FAQ"
              >
                <Edit3 className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => deleteFaq(faq.id)}
                className="p-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 font-bold transition"
                title="Delete FAQ"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-md flex items-center justify-center p-4 font-sans">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl border border-slate-200 text-slate-900 text-xs">
            <h3 className="font-heading font-extrabold text-xl">{editingId ? 'Edit FAQ' : 'Add New FAQ'}</h3>
            
            <form onSubmit={handleSubmit} className="space-y-3 font-sans">
              <div>
                <label className="text-slate-700 font-bold block mb-1">Category</label>
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 font-bold"
                >
                  <option value="Timing">Timing</option>
                  <option value="Location">Location</option>
                  <option value="Event">Event</option>
                  <option value="Bhog">Bhog</option>
                  <option value="Anjali">Anjali</option>
                  <option value="Parking">Parking</option>
                  <option value="Contact">Contact</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label className="text-slate-700 font-bold block mb-1">Visitor Question *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Is bike parking available?"
                  value={form.question}
                  onChange={(e) => setForm({ ...form, question: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-900 font-bold"
                />
              </div>

              <div>
                <label className="text-slate-700 font-bold block mb-1">Official Verified Answer *</label>
                <textarea
                  rows={4}
                  required
                  placeholder="Enter the exact answer for the chatbot..."
                  value={form.answer}
                  onChange={(e) => setForm({ ...form, answer: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-900"
                />
              </div>

              <div className="pt-3 flex justify-end space-x-2">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 rounded-full bg-slate-100 text-slate-700 font-bold">Cancel</button>
                <button type="submit" className="px-6 py-2.5 rounded-full bg-indigo-600 text-white font-bold uppercase">Save & Sync Bot</button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
