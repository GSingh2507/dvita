import React, { useState } from 'react';
import { useDvita } from '../../context/DvitaContext';
import { User, FileText, Heart, Package, X, Share2 } from 'lucide-react';
import { ProductCard } from '../catalog/ProductCard';

export const CustomerDashboard = () => {
  const {
    activeModal,
    setActiveModal,
    userProfile,
    userPrescription,
    orders,
    wishlist,
    products
  } = useDvita();

  const [activeTab, setActiveTab] = useState('profile');

  if (activeModal !== 'customerDashboard') return null;

  const wishlistedProducts = products.filter(p => wishlist.includes(p.id));

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-4 text-[#0F172A] font-sans">
      <div className="bg-[#F0F7FF] border border-[#0284C7]/20 rounded-3xl max-w-4xl w-full p-6 sm:p-8 shadow-2xl space-y-6 max-h-[92vh] overflow-y-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#0284C7]/15 pb-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-[#0284C7] text-white flex items-center justify-center font-bold">
              <User className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-[#0F172A]">MY DVITA VISION PROFILE</h3>
              <p className="text-xs text-gray-500">{userProfile.name} • {userProfile.circleTier} ({userProfile.rewardPoints} Pts)</p>
            </div>
          </div>

          <button onClick={() => setActiveModal(null)} className="p-1 hover:text-[#0284C7]">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center space-x-2 border-b border-[#0284C7]/15 pb-2 overflow-x-auto text-xs font-bold uppercase tracking-wider">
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
                  activeTab === t.id ? 'bg-[#0284C7] text-white' : 'bg-white text-gray-600 hover:text-black border border-gray-200'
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
          <div className="space-y-6 text-xs">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white p-5 rounded-2xl border border-[#0284C7]/15 space-y-1">
                <span className="text-[10px] text-gray-400 uppercase font-semibold">CLASSIFIED FACE GEOMETRY</span>
                <div className="text-2xl font-extrabold text-[#0F172A]">{userProfile.faceShape}</div>
                <p className="text-[11px] text-gray-500">Matches Cat-eye, Round & Titanium frames</p>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-[#0284C7]/15 space-y-1">
                <span className="text-[10px] text-gray-400 uppercase font-semibold">STYLE PREFERENCE</span>
                <div className="text-2xl font-extrabold text-[#0F172A]">{userProfile.stylePreference}</div>
                <p className="text-[11px] text-gray-500">Prefers Japanese Titanium & Gold accents</p>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-[#0284C7]/15 space-y-1">
                <span className="text-[10px] text-gray-400 uppercase font-semibold">DVITA CIRCLE REWARDS</span>
                <div className="text-2xl font-extrabold text-[#0284C7]">{userProfile.rewardPoints} Pts</div>
                <p className="text-[11px] text-[#0284C7] font-bold">Gold Tier Member Benefits Active</p>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: PRESCRIPTION VAULT */}
        {activeTab === 'prescription' && (
          <div className="space-y-6 text-xs">
            <div className="bg-white p-6 rounded-3xl border border-[#0284C7]/15 space-y-4 shadow-sm">
              <div className="flex justify-between items-center border-b border-gray-100 pb-3">
                <div>
                  <span className="text-[10px] text-[#0284C7] uppercase font-bold tracking-wider block">LOCKED OPTICAL RECORD</span>
                  <h4 className="text-xl font-bold text-[#0F172A]">{userPrescription.patientName}'s Prescription</h4>
                </div>
                <span className="px-2.5 py-1 rounded bg-[#E0F2FE] text-[#0369A1] text-[10px] font-bold">
                  VERIFIED BY OPTOMETRIST
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs">
                <div className="p-4 bg-[#E0F2FE]/40 rounded-2xl space-y-2">
                  <span className="font-bold text-[#0F172A] block uppercase text-[10px]">Right Eye (OD)</span>
                  <div>SPH: <strong className="text-[#0F172A]">{userPrescription.sphRight}</strong></div>
                  <div>CYL: <strong className="text-[#0F172A]">{userPrescription.cylRight}</strong></div>
                  <div>AXIS: <strong className="text-[#0F172A]">{userPrescription.axisRight}</strong></div>
                </div>

                <div className="p-4 bg-[#E0F2FE]/40 rounded-2xl space-y-2">
                  <span className="font-bold text-[#0F172A] block uppercase text-[10px]">Left Eye (OS)</span>
                  <div>SPH: <strong className="text-[#0F172A]">{userPrescription.sphLeft}</strong></div>
                  <div>CYL: <strong className="text-[#0F172A]">{userPrescription.cylLeft}</strong></div>
                  <div>AXIS: <strong className="text-[#0F172A]">{userPrescription.axisLeft}</strong></div>
                </div>
              </div>

              <div className="flex justify-between items-center text-[11px] pt-2 border-t border-gray-100 text-gray-500">
                <span>Pupillary Distance (PD): <strong className="text-[#0F172A]">{userPrescription.pd}</strong></span>
                <span>Prescribed by: <strong className="text-[#0F172A]">{userPrescription.doctorName}</strong></span>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: ORDERS */}
        {activeTab === 'orders' && (
          <div className="space-y-4 text-xs">
            {orders.map(o => (
              <div key={o.id} className="bg-white p-5 rounded-2xl border border-[#0284C7]/15 space-y-3">
                <div className="flex justify-between items-center">
                  <div>
                    <span className="font-bold text-[#0F172A] text-sm">{o.id}</span>
                    <span className="text-gray-400 text-[10px] block">Placed on {o.date}</span>
                  </div>
                  <button
                    onClick={() => setActiveModal('orderTracker')}
                    className="px-4 py-2 rounded-full bg-[#0284C7] text-white text-[10px] font-bold uppercase tracking-wider hover:bg-[#0369A1] transition"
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
          <div className="space-y-6 text-xs">
            <div className="flex justify-between items-center border-b border-[#0284C7]/15 pb-3">
              <span className="text-[#0284C7] uppercase font-bold text-[10px] tracking-wider">SAVED SHORTLIST</span>
              <button
                onClick={() => setActiveModal('askFriend')}
                className="px-4 py-2 rounded-full bg-[#0284C7] text-white font-bold text-xs uppercase flex items-center space-x-1.5 shadow"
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
