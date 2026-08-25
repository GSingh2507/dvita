import React, { useState } from 'react';
import { useDvita } from '../../context/DvitaContext';
import { User, FileText, Heart, Package, Calendar, Award, X, Share2, ShieldCheck, Eye, Plus } from 'lucide-react';
import { ProductCard } from '../catalog/ProductCard';

export const CustomerDashboard = () => {
  const {
    activeModal,
    setActiveModal,
    userProfile,
    userPrescription,
    setUserPrescription,
    orders,
    wishlist,
    products
  } = useDvita();

  const [activeTab, setActiveTab] = useState('profile'); // 'profile' | 'prescription' | 'orders' | 'wishlist'
  const [editingPrescription, setEditingPrescription] = useState(false);

  if (activeModal !== 'customerDashboard') return null;

  const wishlistedProducts = products.filter(p => wishlist.includes(p.id));

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 text-[#0D0D0D]">
      <div className="bg-[#FBF9F5] border border-[#0D0D0D]/10 rounded-3xl max-w-4xl w-full p-6 sm:p-8 shadow-2xl space-y-6 max-h-[92vh] overflow-y-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#0D0D0D]/10 pb-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-[#0D0D0D] text-[#C8A97E] flex items-center justify-center font-bold">
              <User className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-editorial text-2xl font-bold text-[#0D0D0D]">MY DVITA VISION PROFILE</h3>
              <p className="text-xs font-mono text-gray-500">{userProfile.name} • {userProfile.circleTier} ({userProfile.rewardPoints} Pts)</p>
            </div>
          </div>

          <button onClick={() => setActiveModal(null)} className="p-1 hover:text-[#C8A97E]">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center space-x-2 border-b border-[#0D0D0D]/10 pb-2 overflow-x-auto font-mono text-xs font-bold uppercase tracking-wider">
          {[
            { id: 'profile', label: 'Vision Profile', icon: User },
            { id: 'prescription', label: 'Prescription Vault', icon: FileText },
            { id: 'orders', label: 'Orders & Tracking', icon: Package },
            { id: 'wishlist', label: `Wishlist (${wishlistedProducts.length})`, icon: Heart },
          ].map(t => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id)}
                className={`flex items-center space-x-1.5 px-4 py-2 rounded-full whitespace-nowrap transition ${
                  activeTab === t.id ? 'bg-[#0D0D0D] text-white' : 'bg-white text-gray-600 hover:text-black border border-gray-200'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: VISION PROFILE */}
        {activeTab === 'profile' && (
          <div className="space-y-6 font-mono text-xs">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white p-5 rounded-2xl border border-[#0D0D0D]/10 space-y-1">
                <span className="text-[10px] text-gray-400 uppercase">CLASSIFIED FACE GEOMETRY</span>
                <div className="font-editorial text-2xl font-black text-[#0D0D0D]">{userProfile.faceShape}</div>
                <p className="text-[11px] text-gray-500 font-sans">Matches Cat-eye, Round & Titanium frames</p>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-[#0D0D0D]/10 space-y-1">
                <span className="text-[10px] text-gray-400 uppercase">STYLE PREFERENCE</span>
                <div className="font-editorial text-2xl font-black text-[#0D0D0D]">{userProfile.stylePreference}</div>
                <p className="text-[11px] text-gray-500 font-sans">Prefers Japanese Titanium & Gold accents</p>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-[#0D0D0D]/10 space-y-1">
                <span className="text-[10px] text-gray-400 uppercase">DVITA CIRCLE REWARDS</span>
                <div className="font-editorial text-2xl font-black text-[#C8A97E]">{userProfile.rewardPoints} Pts</div>
                <p className="text-[11px] text-emerald-600 font-bold">Gold Tier Member Benefits Active</p>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: PRESCRIPTION VAULT */}
        {activeTab === 'prescription' && (
          <div className="space-y-6 font-mono text-xs">
            <div className="bg-white p-6 rounded-3xl border border-[#0D0D0D]/10 space-y-4 shadow-sm">
              <div className="flex justify-between items-center border-b border-gray-100 pb-3">
                <div>
                  <span className="text-[10px] text-[#C8A97E] uppercase font-bold tracking-widest block">LOCKED OPTICAL RECORD</span>
                  <h4 className="font-editorial text-xl font-bold text-[#0D0D0D]">{userPrescription.patientName}'s Prescription</h4>
                </div>
                <span className="px-2.5 py-1 rounded bg-emerald-950 text-emerald-400 text-[10px] font-bold">
                  VERIFIED BY OPTOMETRIST
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs">
                <div className="p-4 bg-[#F4F0EA] rounded-2xl space-y-2">
                  <span className="font-bold text-[#0D0D0D] block uppercase text-[10px]">Right Eye (OD)</span>
                  <div>SPH: <strong className="text-[#0D0D0D]">{userPrescription.sphRight}</strong></div>
                  <div>CYL: <strong className="text-[#0D0D0D]">{userPrescription.cylRight}</strong></div>
                  <div>AXIS: <strong className="text-[#0D0D0D]">{userPrescription.axisRight}</strong></div>
                </div>

                <div className="p-4 bg-[#F4F0EA] rounded-2xl space-y-2">
                  <span className="font-bold text-[#0D0D0D] block uppercase text-[10px]">Left Eye (OS)</span>
                  <div>SPH: <strong className="text-[#0D0D0D]">{userPrescription.sphLeft}</strong></div>
                  <div>CYL: <strong className="text-[#0D0D0D]">{userPrescription.cylLeft}</strong></div>
                  <div>AXIS: <strong className="text-[#0D0D0D]">{userPrescription.axisLeft}</strong></div>
                </div>
              </div>

              <div className="flex justify-between items-center text-[11px] pt-2 border-t border-gray-100 text-gray-500">
                <span>Pupillary Distance (PD): <strong className="text-[#0D0D0D]">{userPrescription.pd}</strong></span>
                <span>Prescribed by: <strong className="text-[#0D0D0D]">{userPrescription.doctorName}</strong></span>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: ORDERS */}
        {activeTab === 'orders' && (
          <div className="space-y-4 font-mono text-xs">
            {orders.map(o => (
              <div key={o.id} className="bg-white p-5 rounded-2xl border border-[#0D0D0D]/10 space-y-3">
                <div className="flex justify-between items-center">
                  <div>
                    <span className="font-bold text-[#0D0D0D] text-sm">{o.id}</span>
                    <span className="text-gray-400 text-[10px] block">Placed on {o.date}</span>
                  </div>
                  <button
                    onClick={() => setActiveModal('orderTracker')}
                    className="px-4 py-2 rounded-full bg-[#0D0D0D] text-white text-[10px] font-bold uppercase tracking-widest hover:bg-[#C8A97E] hover:text-black transition"
                  >
                    VIEW LIVE TIMELINE →
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB 4: WISHLIST & ASK A FRIEND */}
        {activeTab === 'wishlist' && (
          <div className="space-y-6 font-mono text-xs">
            <div className="flex justify-between items-center border-b border-[#0D0D0D]/10 pb-3">
              <span className="text-[#C8A97E] uppercase font-bold text-[10px] tracking-widest">SAVED SHORTLIST</span>
              <button
                onClick={() => setActiveModal('askFriend')}
                className="px-4 py-2 rounded-full bg-[#C8A97E] text-black font-bold text-xs uppercase flex items-center space-x-1.5 shadow"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>ASK A FRIEND (CREATE POLL)</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {wishlistedProducts.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
