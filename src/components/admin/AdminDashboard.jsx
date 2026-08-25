import React, { useState } from 'react';
import { useDvita } from '../../context/DvitaContext';
import { LayoutDashboard, ArrowLeft } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

const salesAnalyticsData = [
  { day: 'Mon', revenue: 42000, sunglasses: 24, eyeglasses: 18 },
  { day: 'Tue', revenue: 58000, sunglasses: 32, eyeglasses: 22 },
  { day: 'Wed', revenue: 51000, sunglasses: 28, eyeglasses: 20 },
  { day: 'Thu', revenue: 64000, sunglasses: 35, eyeglasses: 26 },
  { day: 'Fri', revenue: 89000, sunglasses: 48, eyeglasses: 36 },
  { day: 'Sat', revenue: 112000, sunglasses: 65, eyeglasses: 42 },
  { day: 'Sun', revenue: 98000, sunglasses: 54, eyeglasses: 38 },
];

export const AdminDashboard = () => {
  const { setActiveView, products } = useDvita();
  const [adminTab, setAdminTab] = useState('analytics');

  return (
    <div className="max-w-[1600px] mx-auto p-6 space-y-8 font-sans text-xs text-[#F0F7FF]">
      
      {/* Header Banner */}
      <div className="bg-[#0F172A] border border-[#1E293B] p-6 rounded-3xl shadow-xl flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 rounded-2xl bg-[#0284C7]/20 border border-[#0284C7] flex items-center justify-center text-[#38BDF8]">
            <LayoutDashboard className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h2 className="text-2xl font-extrabold text-white">DVITA STUDIO ADMIN</h2>
              <span className="px-2.5 py-0.5 rounded-full bg-[#0284C7] text-white font-bold text-[10px]">
                ENTERPRISE V1.0
              </span>
            </div>
            <p className="text-xs text-[#94A3B8]">E-Commerce Management, Prescription Verification & Inventory Control</p>
          </div>
        </div>

        <button
          onClick={() => setActiveView('storefront')}
          className="px-5 py-2.5 rounded-full bg-white text-black font-bold text-xs uppercase tracking-wider hover:bg-[#38BDF8] transition flex items-center space-x-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>RETURN TO STOREFRONT</span>
        </button>
      </div>

      {/* KPI Ribbon */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-[#0F172A] border border-[#1E293B] p-5 rounded-2xl shadow-lg">
          <span className="text-[10px] text-[#94A3B8] uppercase font-bold block">WEEKLY REVENUE</span>
          <div className="text-3xl font-extrabold text-[#38BDF8] mt-1">₹5,14,000</div>
          <span className="text-[10px] text-emerald-400 font-bold">+18.4% vs last week</span>
        </div>

        <div className="bg-[#0F172A] border border-[#1E293B] p-5 rounded-2xl shadow-lg">
          <span className="text-[10px] text-[#94A3B8] uppercase font-bold block">ACTIVE OPTICAL ORDERS</span>
          <div className="text-3xl font-extrabold text-white mt-1">42 Orders</div>
          <span className="text-[10px] text-[#38BDF8] font-bold">14 In Assembly Lab</span>
        </div>

        <div className="bg-[#0F172A] border border-[#1E293B] p-5 rounded-2xl shadow-lg">
          <span className="text-[10px] text-[#94A3B8] uppercase font-bold block">PRESCRIPTIONS PENDING</span>
          <div className="text-3xl font-extrabold text-amber-400 mt-1">5 Verification</div>
          <span className="text-[10px] text-amber-300 font-bold">Requires Optometrist Sign-off</span>
        </div>

        <div className="bg-[#0F172A] border border-[#1E293B] p-5 rounded-2xl shadow-lg">
          <span className="text-[10px] text-[#94A3B8] uppercase font-bold block">LOW STOCK SKUS</span>
          <div className="text-3xl font-extrabold text-rose-400 mt-1">3 SKUs</div>
          <span className="text-[10px] text-rose-300 font-bold">Titanium & Sovereign Lenses</span>
        </div>
      </div>

      {/* Admin Tab Navigation */}
      <div className="flex items-center space-x-3 border-b border-[#1E293B] pb-3 text-xs font-bold uppercase">
        <button
          onClick={() => setAdminTab('analytics')}
          className={`px-5 py-2.5 rounded-full transition ${adminTab === 'analytics' ? 'bg-[#0284C7] text-white' : 'bg-[#0F172A] text-gray-400 hover:text-white'}`}
        >
          Sales & Revenue Analytics
        </button>
        <button
          onClick={() => setAdminTab('inventory')}
          className={`px-5 py-2.5 rounded-full transition ${adminTab === 'inventory' ? 'bg-[#0284C7] text-white' : 'bg-[#0F172A] text-gray-400 hover:text-white'}`}
        >
          SKU Inventory Registry ({products.length})
        </button>
        <button
          onClick={() => setAdminTab('prescriptions')}
          className={`px-5 py-2.5 rounded-full transition ${adminTab === 'prescriptions' ? 'bg-[#0284C7] text-white' : 'bg-[#0F172A] text-gray-400 hover:text-white'}`}
        >
          Optical Prescription Queue (5)
        </button>
      </div>

      {/* TAB 1: ANALYTICS */}
      {adminTab === 'analytics' && (
        <div className="bg-[#0F172A] border border-[#1E293B] p-6 rounded-3xl space-y-4">
          <div className="flex justify-between items-center border-b border-[#1E293B] pb-3">
            <h3 className="text-xl font-bold text-white uppercase">REVENUE & UNITS PERFORMANCE</h3>
            <span className="text-xs text-[#38BDF8]">DAILY BREAKDOWN</span>
          </div>

          <div className="h-80 w-full bg-[#0A1128] p-4 rounded-2xl border border-[#1E293B]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={salesAnalyticsData}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0284C7" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#0284C7" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" />
                <XAxis dataKey="day" stroke="#94A3B8" fontSize={11} fontFamily="Poppins, sans-serif" />
                <YAxis stroke="#94A3B8" fontSize={11} fontFamily="Poppins, sans-serif" />
                <Tooltip contentStyle={{ backgroundColor: '#0F172A', borderColor: '#334155', borderRadius: '8px', fontSize: '12px' }} />
                <Area type="monotone" dataKey="revenue" name="Revenue (₹)" stroke="#38BDF8" fillOpacity={1} fill="url(#colorRev)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* TAB 2: SKU INVENTORY REGISTRY */}
      {adminTab === 'inventory' && (
        <div className="bg-[#0F172A] border border-[#1E293B] p-6 rounded-3xl space-y-4 overflow-x-auto">
          <table className="w-full text-left">
            <thead className="border-b border-[#1E293B] text-[10px] text-[#38BDF8] uppercase">
              <tr>
                <th className="p-3">SKU ID</th>
                <th className="p-3">Product Name</th>
                <th className="p-3">Category</th>
                <th className="p-3">Shape</th>
                <th className="p-3">Material</th>
                <th className="p-3">Price</th>
                <th className="p-3">Stock Level</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1E293B] text-[#D4CDC3]">
              {products.slice(0, 15).map(p => (
                <tr key={p.id} className="hover:bg-[#1E293B]/50">
                  <td className="p-3 font-bold text-white">{p.id}</td>
                  <td className="p-3 font-bold text-white">{p.name}</td>
                  <td className="p-3 text-[#38BDF8]">{p.category}</td>
                  <td className="p-3">{p.frameShape}</td>
                  <td className="p-3 text-gray-400">{p.material}</td>
                  <td className="p-3 font-bold text-white">₹{p.price}</td>
                  <td className="p-3">
                    <span className="px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 font-bold text-[10px]">
                      42 IN STOCK
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* TAB 3: OPTICAL PRESCRIPTION QUEUE */}
      {adminTab === 'prescriptions' && (
        <div className="bg-[#0F172A] border border-[#1E293B] p-6 rounded-3xl space-y-4">
          <div className="border-b border-[#1E293B] pb-3">
            <h3 className="text-xl font-bold text-white uppercase">PENDING PRESCRIPTION VERIFICATION QUEUE</h3>
          </div>

          <div className="space-y-3">
            <div className="bg-[#0A1128] p-4 rounded-2xl border border-[#1E293B] flex items-center justify-between">
              <div>
                <div className="font-bold text-white text-sm">Patient: Aarav Sharma</div>
                <div className="text-gray-400 text-[11px]">Order #ORD-DV-8842 | SPH Right: -1.50 | SPH Left: -1.25 | PD: 63 mm</div>
              </div>

              <div className="flex items-center space-x-2">
                <button className="px-4 py-2 rounded-full bg-emerald-600 text-white font-bold text-[10px] uppercase">
                  ✓ VERIFY LENS GLAZING
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
