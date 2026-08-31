import React, { useState } from 'react';
import { usePujaConnect } from '../../context/PujaConnectContext';
import { AddCommitteeModal } from './AddCommitteeModal';
import { Flame, Search, Filter, Plus, Eye, Edit3, Trash2, MapPin, Handshake, MessageSquare, QrCode } from 'lucide-react';

export const CommitteeList = () => {
  const { committees, deleteCommittee, setSelectedCommitteeId, setActiveTab } = usePujaConnect();
  
  const [searchTerm, setSearchTerm] = useState('');
  const [areaFilter, setAreaFilter] = useState('ALL');
  const [packageFilter, setPackageFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const filteredCommittees = committees.filter(c => {
    if (areaFilter !== 'ALL' && c.area !== areaFilter) return false;
    if (packageFilter !== 'ALL' && c.package !== packageFilter) return false;
    if (statusFilter !== 'ALL' && c.status !== statusFilter) return false;
    if (searchTerm) {
      const q = searchTerm.toLowerCase();
      const matchName = c.name.toLowerCase().includes(q);
      const matchArea = c.area.toLowerCase().includes(q);
      const matchSec = c.secretary.toLowerCase().includes(q);
      if (!matchName && !matchArea && !matchSec) return false;
    }
    return true;
  });

  const handleOpenDetail = (id) => {
    setSelectedCommitteeId(id);
    setActiveTab('committee_detail');
  };

  return (
    <div className="max-w-[1600px] mx-auto p-4 sm:p-6 space-y-6 font-sans">
      
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-200 pb-4 gap-4">
        <div>
          <span className="text-xs font-semibold text-indigo-600 uppercase tracking-wider block">PUJA COMMITTEE NETWORK</span>
          <h1 className="font-heading text-3xl font-extrabold text-slate-900">
            Durgapur Puja Committees ({filteredCommittees.length})
          </h1>
          <p className="text-xs text-slate-500 mt-1">Directory of onboarded Durga Puja & Kali Puja committees in Durgapur</p>
        </div>

        <button
          onClick={() => setIsAddModalOpen(true)}
          className="px-6 py-3 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs uppercase tracking-wider transition shadow-lg flex items-center space-x-2 shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>ADD NEW PUJA COMMITTEE</span>
        </button>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="saas-card p-4 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-4 font-sans text-xs">
        
        {/* Search */}
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            placeholder="Search by Committee, Area, Secretary..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-4 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-indigo-600"
          />
        </div>

        {/* Dropdown Filters */}
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          <div className="flex items-center space-x-1">
            <span className="text-slate-400 font-medium">Area:</span>
            <select
              value={areaFilter}
              onChange={(e) => setAreaFilter(e.target.value)}
              className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-900 focus:outline-none"
            >
              <option value="ALL">All Areas</option>
              {['City Centre', 'Benachity', 'Bidhannagar', 'A-Zone', 'B-Zone', 'Muchipara', 'Fuljhore', 'Andal', 'Steel Park', 'Dhandabag'].map(a => (
                <option key={a} value={a}>{a}</option>
              ))}
            </select>
          </div>

          <div className="flex items-center space-x-1">
            <span className="text-slate-400 font-medium">Package:</span>
            <select
              value={packageFilter}
              onChange={(e) => setPackageFilter(e.target.value)}
              className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-900 focus:outline-none"
            >
              <option value="ALL">All Packages</option>
              <option value="Basic">Basic (₹7.5k)</option>
              <option value="Smart">Smart (₹15k)</option>
              <option value="AI Pro">AI Pro (₹25k)</option>
            </select>
          </div>

          <div className="flex items-center space-x-1">
            <span className="text-slate-400 font-medium">Status:</span>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-900 focus:outline-none"
            >
              <option value="ALL">All Status</option>
              <option value="Active">Active</option>
              <option value="Pending">Pending Incomplete</option>
            </select>
          </div>
        </div>

      </div>

      {/* Directory Table */}
      <div className="saas-card rounded-3xl overflow-hidden shadow-lg border border-slate-200 overflow-x-auto">
        <table className="w-full text-left font-sans text-xs">
          <thead className="bg-slate-900 text-white uppercase text-[10px] tracking-wider font-bold">
            <tr>
              <th className="p-4">Committee & Theme</th>
              <th className="p-4">Area</th>
              <th className="p-4">Package</th>
              <th className="p-4">Status</th>
              <th className="p-4">Sponsors</th>
              <th className="p-4">Sponsor Value</th>
              <th className="p-4">WhatsApp Users</th>
              <th className="p-4">QR Scans</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 bg-white">
            {filteredCommittees.map(c => (
              <tr key={c.id} className="hover:bg-slate-50 transition">
                
                {/* Name & Theme */}
                <td className="p-4 space-y-0.5">
                  <button
                    onClick={() => handleOpenDetail(c.id)}
                    className="font-bold text-slate-900 hover:text-indigo-600 transition text-sm text-left block line-clamp-1"
                  >
                    {c.name}
                  </button>
                  <p className="text-[11px] text-slate-500 line-clamp-1 italic">
                    Theme: {c.theme}
                  </p>
                  <span className="text-[10px] text-slate-400">Sec: {c.secretary} ({c.phone})</span>
                </td>

                {/* Area */}
                <td className="p-4 font-semibold text-slate-700">
                  <div className="flex items-center space-x-1">
                    <MapPin className="w-3.5 h-3.5 text-indigo-600" />
                    <span>{c.area}</span>
                  </div>
                </td>

                {/* Package */}
                <td className="p-4">
                  <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                    c.package === 'AI Pro' ? 'bg-indigo-100 text-indigo-800 border border-indigo-200' :
                    c.package === 'Smart' ? 'bg-amber-100 text-amber-800 border border-amber-200' :
                    'bg-slate-100 text-slate-700'
                  }`}>
                    {c.package} (₹{c.packagePrice.toLocaleString()})
                  </span>
                </td>

                {/* Status */}
                <td className="p-4">
                  <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                    c.status === 'Active' ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                  }`}>
                    {c.status === 'Active' ? '🟢 Active' : '🟡 Pending'}
                  </span>
                </td>

                {/* Sponsors Count */}
                <td className="p-4 font-bold text-slate-900">
                  {c.sponsorsCount} Sponsors
                </td>

                {/* Sponsor Value */}
                <td className="p-4 font-extrabold text-emerald-600">
                  ₹{c.sponsorValue.toLocaleString()}
                </td>

                {/* WhatsApp Users */}
                <td className="p-4 font-semibold text-indigo-600">
                  {c.whatsappUsers.toLocaleString()}
                </td>

                {/* QR Scans */}
                <td className="p-4 font-semibold text-slate-700">
                  {c.qrScans.toLocaleString()}
                </td>

                {/* Actions */}
                <td className="p-4 text-right space-x-1 shrink-0">
                  <button
                    onClick={() => handleOpenDetail(c.id)}
                    className="px-3 py-1.5 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold text-xs inline-flex items-center space-x-1"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Portal</span>
                  </button>

                  <button
                    onClick={() => deleteCommittee(c.id)}
                    className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-rose-50"
                    title="Delete"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>

              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add Modal */}
      <AddCommitteeModal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} />

    </div>
  );
};
