import React from 'react';
import { useDvita } from '../../context/DvitaContext';
import { Package, X, CheckCircle2, Clock, Truck, ShieldCheck, FileText } from 'lucide-react';

export const OrderTrackerModal = () => {
  const { activeModal, setActiveModal, orders } = useDvita();

  if (activeModal !== 'orderTracker' || orders.length === 0) return null;

  const activeOrder = orders[0];

  const milestones = [
    { key: 'ORDER_PLACED', label: 'Order Placed', desc: 'Order received & confirmed in system.' },
    { key: 'PRESCRIPTION_VERIFIED', label: 'Prescription Verified', desc: 'Optical lab verified SPH, CYL & PD numbers.' },
    { key: 'LENS_PREPARATION', label: 'Lens Preparation', desc: 'Precision surfacing & anti-reflective coating.' },
    { key: 'FRAME_ASSEMBLY', label: 'Frame Assembly', desc: 'Custom glazing & bevel fitting into titanium frame.' },
    { key: 'QUALITY_CHECK', label: 'Quality Check', desc: 'Laser alignment & alignment stress test.' },
    { key: 'SHIPPED', label: 'Shipped', desc: 'Handed over to BlueDart express courier.' },
    { key: 'DELIVERED', label: 'Delivered', desc: 'Arrived at your doorstep.' }
  ];

  // determine active index
  const currentIndex = milestones.findIndex(m => m.key === activeOrder.status);
  const activeIdx = currentIndex >= 0 ? currentIndex : 3;

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 text-[#0D0D0D]">
      <div className="bg-[#FBF9F5] border border-[#0D0D0D]/10 rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#0D0D0D]/10 pb-4">
          <div className="flex items-center space-x-2">
            <Package className="w-5 h-5 text-[#C8A97E]" />
            <h3 className="font-editorial text-xl font-bold">OPTICAL ORDER STATUS TIMELINE</h3>
          </div>
          <button onClick={() => setActiveModal(null)} className="p-1 hover:text-[#C8A97E]">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Active Order Summary Card */}
        <div className="bg-white p-4 rounded-2xl border border-[#0D0D0D]/10 font-mono text-xs space-y-2 shadow-sm">
          <div className="flex justify-between items-center">
            <span className="font-bold text-[#0D0D0D] text-sm">{activeOrder.id}</span>
            <span className="px-2.5 py-0.5 rounded bg-emerald-950 text-emerald-400 font-bold text-[10px]">
              TRACKING: {activeOrder.trackingNumber}
            </span>
          </div>
          <div className="text-gray-500">Placed on {activeOrder.date} | Total Amount: ₹{activeOrder.totalAmount}</div>
        </div>

        {/* Milestones Vertical Timeline */}
        <div className="relative border-l-2 border-gray-200 pl-6 space-y-6 font-mono text-xs">
          {milestones.map((m, idx) => {
            const isDone = idx <= activeIdx;
            const isCurrent = idx === activeIdx;
            return (
              <div key={m.key} className="relative">
                <div className={`absolute -left-[31px] top-0 w-4 h-4 rounded-full border-2 transition ${
                  isCurrent
                    ? 'bg-[#C8A97E] border-[#0D0D0D] ring-4 ring-[#C8A97E]/30 animate-pulse'
                    : isDone
                    ? 'bg-[#0D0D0D] border-[#0D0D0D]'
                    : 'bg-white border-gray-300'
                }`}></div>

                <div>
                  <div className="flex items-center space-x-2">
                    <span className={`font-bold text-xs uppercase ${isDone ? 'text-[#0D0D0D]' : 'text-gray-400'}`}>
                      {m.label}
                    </span>
                    {isCurrent && (
                      <span className="px-2 py-0.5 rounded bg-[#C8A97E] text-black text-[9px] font-bold">
                        CURRENT STAGE
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-gray-500 font-sans mt-0.5">{m.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="pt-2 text-center font-mono text-[10px] text-gray-400">
          Estimated Delivery Date: August 28, 2026 via Express Courier
        </div>

      </div>
    </div>
  );
};
