import React, { useState } from 'react';
import { useDvita } from '../../context/DvitaContext';
import { Sparkles, X, ArrowRight, Camera } from 'lucide-react';

export const AiStylistModal = () => {
  const { activeModal, setActiveModal, products, openVirtualTryOn } = useDvita();
  const [step, setStep] = useState(1);

  const [answers, setAnswers] = useState({
    style: "Minimal",
    occasion: "Daily & Office",
    budget: "₹3000 - ₹6000"
  });

  if (activeModal !== 'aiStylist') return null;

  const stylesList = ["Minimal", "Classic", "Bold Statement", "Professional", "Trendy", "Sporty"];
  const occasionsList = ["Daily & Office", "Driving & Outdoor", "Travel & Resort", "Fashion & Events"];
  const budgetList = ["Under ₹3000", "₹3000 - ₹6000", "Premium Titanium (₹6000+)"];

  const recommendedProducts = products.filter(p => p.isBestseller || p.isNewArrival).slice(0, 4);

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 font-sans">
      <div className="bg-[#0A1128] border border-[#1E293B] rounded-3xl max-w-3xl w-full p-6 sm:p-8 text-[#F0F7FF] shadow-2xl space-y-6 relative overflow-hidden">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#1E293B] pb-4">
          <div className="flex items-center space-x-2">
            <Sparkles className="w-5 h-5 text-[#38BDF8]" />
            <h3 className="text-2xl font-bold text-white uppercase tracking-wide">
              DVITA AI STYLIST — "FIND MY FRAME"
            </h3>
          </div>
          <button
            onClick={() => { setStep(1); setActiveModal(null); }}
            className="p-1 text-gray-400 hover:text-white transition"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* STEP 1: STYLE PERSONA */}
        {step === 1 && (
          <div className="space-y-6 text-xs">
            <div className="space-y-1">
              <span className="text-[10px] text-[#38BDF8] uppercase tracking-wider block font-bold">STEP 1 OF 3</span>
              <h4 className="text-2xl text-white font-bold">What is your personal style aesthetic?</h4>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {stylesList.map(st => (
                <button
                  key={st}
                  onClick={() => setAnswers({ ...answers, style: st })}
                  className={`p-4 rounded-2xl border text-left font-bold transition ${
                    answers.style === st
                      ? 'bg-[#0284C7] text-white border-[#0284C7]'
                      : 'bg-[#0F172A] text-white border-[#1E293B] hover:border-[#38BDF8]'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>

            <div className="flex justify-end pt-4">
              <button
                onClick={() => setStep(2)}
                className="px-6 py-3.5 rounded-full bg-[#0284C7] text-white font-bold text-xs uppercase tracking-wider flex items-center space-x-2 shadow-xl hover:bg-[#0369A1] transition"
              >
                <span>NEXT: OCCASION</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: OCCASION & BUDGET */}
        {step === 2 && (
          <div className="space-y-6 text-xs">
            <div className="space-y-1">
              <span className="text-[10px] text-[#38BDF8] uppercase tracking-wider block font-bold">STEP 2 OF 3</span>
              <h4 className="text-2xl text-white font-bold">What are you primary shopping for?</h4>
            </div>

            <div className="space-y-2">
              <span className="text-gray-400 block text-[10px]">Occasion:</span>
              <div className="grid grid-cols-2 gap-3">
                {occasionsList.map(occ => (
                  <button
                    key={occ}
                    onClick={() => setAnswers({ ...answers, occasion: occ })}
                    className={`p-3.5 rounded-xl border text-left font-bold transition ${
                      answers.occasion === occ ? 'bg-white text-[#0A1128] border-white' : 'bg-[#0F172A] text-white border-[#1E293B]'
                    }`}
                  >
                    {occ}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <span className="text-gray-400 block text-[10px]">Budget Preference:</span>
              <div className="grid grid-cols-3 gap-2">
                {budgetList.map(b => (
                  <button
                    key={b}
                    onClick={() => setAnswers({ ...answers, budget: b })}
                    className={`p-3 rounded-xl border text-center font-bold text-[11px] transition ${
                      answers.budget === b ? 'bg-[#0284C7] text-white border-[#0284C7]' : 'bg-[#0F172A] text-white border-[#1E293B]'
                    }`}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex justify-between pt-4">
              <button
                onClick={() => setStep(1)}
                className="px-4 py-2 text-gray-400 hover:text-white"
              >
                Back
              </button>
              <button
                onClick={() => setStep(3)}
                className="px-6 py-3.5 rounded-full bg-[#0284C7] text-white font-bold text-xs uppercase tracking-wider flex items-center space-x-2 shadow-xl hover:bg-[#0369A1] transition"
              >
                <span>CALCULATE AI STYLIST MATCHES</span>
                <Sparkles className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: CURATED RECOMMENDATIONS */}
        {step === 3 && (
          <div className="space-y-6 text-xs">
            <div className="bg-[#0F172A] p-4 rounded-2xl border border-[#38BDF8]/30 space-y-1">
              <span className="text-[10px] text-[#38BDF8] uppercase font-bold tracking-wider block">AI STYLIST RATIONALE</span>
              <p className="text-white text-xs leading-relaxed">
                Based on your <strong>{answers.style}</strong> preference for <strong>{answers.occasion}</strong> within <strong>{answers.budget}</strong>, we have handpicked these 4 frames engineered for lightweight balance and effortless style.
              </p>
            </div>

            {/* Product Recommendations Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {recommendedProducts.map(p => (
                <div key={p.id} className="bg-[#0F172A] p-3 rounded-2xl border border-[#1E293B] space-y-2 flex flex-col justify-between">
                  <img src={p.images[0]} alt="" className="w-full h-32 object-cover rounded-xl" />
                  <div>
                    <span className="text-[9px] text-[#38BDF8] uppercase block">{p.frameShape}</span>
                    <h5 className="text-sm font-bold text-white line-clamp-1">{p.name}</h5>
                    <div className="text-xs font-bold text-white mt-0.5">₹{p.price}</div>
                  </div>

                  <div className="pt-2 flex flex-col gap-1.5">
                    <button
                      onClick={() => {
                        setActiveModal(null);
                        openVirtualTryOn(p);
                      }}
                      className="w-full py-1.5 rounded-full bg-[#0284C7] text-white text-[9px] font-bold tracking-wider uppercase flex items-center justify-center space-x-1"
                    >
                      <Camera className="w-3 h-3" />
                      <span>TRY ON</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-between items-center pt-2">
              <button onClick={() => setStep(1)} className="text-gray-400 hover:text-white">Retake Quiz</button>
              <button onClick={() => setActiveModal(null)} className="px-6 py-3 rounded-full bg-white text-black font-bold uppercase tracking-wider">
                EXPLORE CATALOG
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
