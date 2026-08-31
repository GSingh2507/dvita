import React, { useState } from 'react';
import { usePujaConnect } from '../../context/PujaConnectContext';
import { X, Flame, Plus, ShieldCheck } from 'lucide-react';

export const AddCommitteeModal = ({ isOpen, onClose }) => {
  const { addCommittee } = usePujaConnect();

  const [form, setForm] = useState({
    name: "",
    pujaType: "Durga Puja",
    area: "City Centre",
    address: "",
    president: "",
    secretary: "",
    treasurer: "",
    phone: "+91 ",
    email: "",
    theme: "",
    startDate: "2026-10-15",
    endDate: "2026-10-20",
    anjaliTime: "09:30 AM",
    bhogTime: "01:30 PM",
    package: "Smart",
    packagePrice: 15000,
    status: "Active",
    logo: "https://images.unsplash.com/photo-1604537529481-157455b84ea6?auto=format&fit=crop&w=400&q=80",
    coverImage: "https://images.unsplash.com/photo-1567157577867-05ccb1388e66?auto=format&fit=crop&w=1200&q=80"
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    let price = 15000;
    if (form.package === 'Basic') price = 7500;
    if (form.package === 'AI Pro') price = 25000;

    addCommittee({
      ...form,
      packagePrice: price
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-md flex items-center justify-center p-4 font-sans">
      <div className="bg-white rounded-3xl max-w-3xl w-full p-6 sm:p-8 shadow-2xl space-y-6 max-h-[92vh] overflow-y-auto border border-slate-200 text-slate-900">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
              <Flame className="w-5 h-5 fill-indigo-600" />
            </div>
            <div>
              <h3 className="font-heading font-extrabold text-2xl text-slate-900">Onboard New Puja Committee</h3>
              <p className="text-xs text-slate-500">Register Durga Puja / Kali Puja committee into GrowGlobal network</p>
            </div>
          </div>

          <button onClick={onClose} className="p-2 rounded-full hover:bg-slate-100 text-slate-500">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4 text-xs font-sans">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-slate-600 block mb-1 font-bold">Committee Name *</label>
              <input
                type="text"
                required
                placeholder="e.g. City Centre Sarbojanin Durga Puja"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-900 focus:outline-none focus:border-indigo-600"
              />
            </div>

            <div>
              <label className="text-slate-600 block mb-1 font-bold">Puja Type *</label>
              <select
                value={form.pujaType}
                onChange={(e) => setForm({ ...form, pujaType: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-900 focus:outline-none focus:border-indigo-600 font-medium"
              >
                <option value="Durga Puja">Durga Puja</option>
                <option value="Kali Puja">Kali Puja</option>
                <option value="Saraswati Puja">Saraswati Puja</option>
                <option value="Jagaddhatri Puja">Jagaddhatri Puja</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-slate-600 block mb-1 font-bold">Durgapur Area / Locality *</label>
              <select
                value={form.area}
                onChange={(e) => setForm({ ...form, area: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-900 focus:outline-none focus:border-indigo-600 font-medium"
              >
                {['City Centre', 'Benachity', 'Bidhannagar', 'A-Zone', 'B-Zone', 'Muchipara', 'Fuljhore', 'Andal', 'Steel Park', 'Dhandabag', 'Shyamapur', 'Mamra', 'Waria', 'Bhangakad', 'Coke Oven'].map(a => (
                  <option key={a} value={a}>{a}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-slate-600 block mb-1 font-bold">Subscription Package *</label>
              <select
                value={form.package}
                onChange={(e) => setForm({ ...form, package: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-900 focus:outline-none focus:border-indigo-600 font-medium"
              >
                <option value="Basic">Basic (₹7,500)</option>
                <option value="Smart">Smart (₹15,000)</option>
                <option value="AI Pro">AI Pro (₹25,000)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="text-slate-600 block mb-1 font-bold">Full Address *</label>
            <input
              type="text"
              required
              placeholder="e.g. Central Park Grounds, City Centre, Durgapur 713216"
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-900 focus:outline-none focus:border-indigo-600"
            />
          </div>

          {/* Office Bearers */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2 border-t border-slate-100">
            <div>
              <label className="text-slate-600 block mb-1 font-semibold">President Name</label>
              <input
                type="text"
                placeholder="President"
                value={form.president}
                onChange={(e) => setForm({ ...form, president: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-900"
              />
            </div>
            <div>
              <label className="text-slate-600 block mb-1 font-semibold">Secretary Name *</label>
              <input
                type="text"
                required
                placeholder="Secretary"
                value={form.secretary}
                onChange={(e) => setForm({ ...form, secretary: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-900"
              />
            </div>
            <div>
              <label className="text-slate-600 block mb-1 font-semibold">Treasurer Name</label>
              <input
                type="text"
                placeholder="Treasurer"
                value={form.treasurer}
                onChange={(e) => setForm({ ...form, treasurer: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-900"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-slate-600 block mb-1 font-bold">Contact Phone *</label>
              <input
                type="text"
                required
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-900"
              />
            </div>
            <div>
              <label className="text-slate-600 block mb-1 font-bold">Contact Email</label>
              <input
                type="email"
                placeholder="committee@gmail.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-900"
              />
            </div>
          </div>

          <div>
            <label className="text-slate-600 block mb-1 font-bold">Puja Art Theme Concept</label>
            <input
              type="text"
              placeholder="e.g. Eco-Friendly Terracotta & Temple Heritage of Bishnupur"
              value={form.theme}
              onChange={(e) => setForm({ ...form, theme: e.target.value })}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-900"
            />
          </div>

          <div className="pt-4 border-t border-slate-100 flex justify-end space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-3 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-8 py-3.5 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs uppercase tracking-wider transition shadow-xl flex items-center space-x-2"
            >
              <Flame className="w-4 h-4 text-amber-300" />
              <span>CREATE PUJA PROFILE</span>
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
