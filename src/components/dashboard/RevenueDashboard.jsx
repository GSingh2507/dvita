import React, { useState } from 'react';
import { usePujaConnect } from '../../context/PujaConnectContext';
import { DollarSign, TrendingUp, Building2, Store, Handshake, Filter, Download } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, PieChart, Pie, Cell } from 'recharts';

export const RevenueDashboard = () => {
  const { metrics, monthlyRevenueData, committees, businesses } = usePujaConnect();
  const [timeFilter, setTimeFilter] = useState('Puja season');

  const revenueByProduct = [
    { name: "Committee Subscriptions", value: 380000, color: "#4F46E5" },
    { name: "Business Advertising", value: 240000, color: "#E11D48" },
    { name: "Sponsorship Facilitation", value: 170000, color: "#D97706" },
    { name: "AI/WhatsApp Packages", value: 70000, color: "#10B981" }
  ];

  return (
    <div className="max-w-[1600px] mx-auto p-4 sm:p-6 space-y-8 font-sans">
      
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-200 pb-6 gap-4">
        <div>
          <span className="text-xs font-semibold text-indigo-600 uppercase tracking-wider block">GROWGLOBAL REVENUE ANALYTICS</span>
          <h1 className="font-heading text-3xl font-extrabold text-slate-900">
            Revenue Overview
          </h1>
          <p className="text-xs text-slate-500 mt-1">Platform earnings from subscriptions, business ads, sponsorship fees & AI add-ons</p>
        </div>

        {/* Time Filters & Download */}
        <div className="flex items-center space-x-2">
          {['This week', 'This month', 'Puja season', 'Custom'].map(tf => (
            <button
              key={tf}
              onClick={() => setTimeFilter(tf)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold transition ${
                timeFilter === tf ? 'bg-indigo-600 text-white shadow' : 'bg-white text-slate-700 border border-slate-200 hover:border-indigo-400'
              }`}
            >
              {tf}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Ribbon */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="saas-card p-5 rounded-2xl border-l-4 border-l-indigo-600 space-y-1">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">TOTAL PLATFORM REVENUE</span>
          <div className="font-heading text-3xl font-extrabold text-indigo-600">₹8,60,000</div>
          <span className="text-[10px] text-emerald-600 font-bold">+24.5% vs 2025 season</span>
        </div>

        <div className="saas-card p-5 rounded-2xl border-l-4 border-l-rose-600 space-y-1">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">REVENUE PER COMMITTEE</span>
          <div className="font-heading text-3xl font-extrabold text-slate-900">₹28,660</div>
          <span className="text-[10px] text-slate-500">Average across 30 committees</span>
        </div>

        <div className="saas-card p-5 rounded-2xl border-l-4 border-l-amber-600 space-y-1">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">REVENUE PER BUSINESS</span>
          <div className="font-heading text-3xl font-extrabold text-slate-900">₹9,880</div>
          <span className="text-[10px] text-slate-500">Average across 87 ad partners</span>
        </div>

        <div className="saas-card p-5 rounded-2xl border-l-4 border-l-emerald-600 space-y-1">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">SPONSORSHIP COMMISSIONS</span>
          <div className="font-heading text-3xl font-extrabold text-slate-900">₹1,70,000</div>
          <span className="text-[10px] text-emerald-600 font-bold">5% Facilitation Fee</span>
        </div>
      </div>

      {/* CHARTS GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left 8 Cols: Revenue by Month */}
        <div className="lg:col-span-8 saas-card p-6 rounded-3xl space-y-4">
          <div className="flex justify-between items-center border-b border-slate-100 pb-3">
            <div>
              <h3 className="font-heading text-xl font-extrabold text-slate-900">Revenue by Month</h3>
              <p className="text-xs text-slate-500">Historical growth trend from May 2026 to Puja Season peak</p>
            </div>
            <span className="px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold">
              PUJA PEAK
            </span>
          </div>

          <div className="h-80 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyRevenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                <XAxis dataKey="month" stroke="#64748B" fontSize={11} />
                <YAxis stroke="#64748B" fontSize={11} />
                <Tooltip contentStyle={{ backgroundColor: '#0F172A', color: '#FFF', borderRadius: '12px', fontSize: '12px' }} />
                <Bar dataKey="subscriptions" name="Subscriptions (₹)" stackId="a" fill="#4F46E5" />
                <Bar dataKey="advertising" name="Advertising (₹)" stackId="a" fill="#E11D48" />
                <Bar dataKey="sponsorshipFees" name="Sponsorship Fees (₹)" stackId="a" fill="#D97706" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right 4 Cols: Revenue by Product Breakdown */}
        <div className="lg:col-span-4 saas-card p-6 rounded-3xl space-y-4">
          <div className="border-b border-slate-100 pb-3">
            <h3 className="font-heading text-xl font-extrabold text-slate-900">Revenue by Product</h3>
            <p className="text-xs text-slate-500">Share of revenue per product line</p>
          </div>

          <div className="space-y-3 pt-2 text-xs">
            {revenueByProduct.map(prod => (
              <div key={prod.name} className="p-3 bg-slate-50 rounded-xl space-y-1">
                <div className="flex justify-between font-bold text-slate-900">
                  <span>{prod.name}</span>
                  <span style={{ color: prod.color }}>₹{prod.value.toLocaleString()}</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${Math.round((prod.value / 860000) * 100)}%`, backgroundColor: prod.color }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};
