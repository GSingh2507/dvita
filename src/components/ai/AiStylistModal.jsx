import React, { useState } from 'react';
import { useDvita } from '../../context/DvitaContext';
import { Sparkles, X, Check, ArrowRight, Camera } from 'lucide-react';

export const AiStylistModal = () => {
  const { activeModal, setActiveModal, products, openPdp, openVirtualTryOn } = useDvita();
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

  // Recommended products based on quiz selection
  const recommendedProducts = products.filter(p => p.isBestseller || p.isNewArrival).slice(0, 4);

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-[#0D0D0D] border border-[#262626] rounded-3xl max-w-3xl w-full p-6 sm:p-8 text-[#FBF9F5] shadow-2xl space-y-6 relative overflow-hidden">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#262626] pb-4">
          <div className="flex items-center space-x-2">
            <Sparkles className="w-5 h-5 text-[#C8A97E]" />
            <h3 className="font-editorial text-2xl font-bold text-white uppercase tracking-wide">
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
          <div className="space-y-6 font-mono text-xs">
            <div className="space-y-1">
              <span className="text-[10px] text-[#C8A97E] uppercase tracking-widest block font-bold">STEP 1 OF 3</span>
              <h4 className="font-editorial text-2xl text-white font-bold">What is your personal style aesthetic?</h4>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {stylesList.map(st => (
                <button
                  key={st}
                  onClick={() => setAnswers({ ...answers, style: st })}
                  className={`p-4 rounded-2xl border text-left font-bold transition ${
                    answers.style === st
                      ? 'bg-[#C8A97E] text-black border-[#C8A97E]'
                      : 'bg-[#141414] text-white border-[#262626] hover:border-[#C8A97E]'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>

            <div className="flex justify-end pt-4">
              <button
                onClick={() => setStep(2)}
                className="px-6 py-3.5 rounded-full bg-[#C8A97E] text-black font-mono font-bold text-xs uppercase tracking-widest flex items-center space-x-2 shadow-xl hover:bg-[#B89768] transition"
              >
                <span>NEXT: OCCASION</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: OCCASION & BUDGET */}
        {step === 2 && (
          <div className="space-y-6 font-mono text-xs">
            <div className="space-y-1">
              <span className="text-[10px] text-[#C8A97E] uppercase tracking-widest block font-bold">STEP 2 OF 3</span>
              <h4 className="font-editorial text-2xl text-white font-bold">What are you primary shopping for?</h4>
            </div>

            <div className="space-y-2">
              <span className="text-gray-400 block text-[10px]">Occasion:</span>
              <div className="grid grid-cols-2 gap-3">
                {occasionsList.map(occ => (
                  <button
                    key={occ}
                    onClick={() => setAnswers({ ...answers, occasion: occ })}
                    className={`p-3.5 rounded-xl border text-left font-bold transition ${
                      answers.occasion === occ ? 'bg-white text-black border-white' : 'bg-[#141414] text-white border-[#262626]'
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
                      answers.budget === b ? 'bg-[#C8A97E] text-black border-[#C8A97E]' : 'bg-[#141414] text-white border-[#262626]'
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
                className="px-6 py-3.5 rounded-full bg-[#C8A97E] text-black font-mono font-bold text-xs uppercase tracking-widest flex items-center space-x-2 shadow-xl"
              >
                <span>CALCULATE AI STYLIST MATCHES</span>
                <Sparkles className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: CURATED RECOMMENDATIONS */}
        {step === 3 && (
          <div className="space-y-6 font-mono text-xs">
            <div className="bg-[#141414] p-4 rounded-2xl border border-[#C8A97E]/30 space-y-1">
              <span className="text-[10px] text-[#C8A97E] uppercase font-bold tracking-widest block">AI STYLIST RATIONALE</span>
              <p className="text-white text-xs leading-relaxed font-sans">
                Based on your <strong>{answers.style}</strong> preference for <strong>{answers.occasion}</strong> within <strong>{answers.budget}</strong>, we have handpicked these 4 frames engineered for lightweight balance and effortless style.
              </p>
            </div>

            {/* Product Recommendations Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {recommendedProducts.map(p => (
                <div key={p.id} className="bg-[#141414] p-3 rounded-2xl border border-[#262626] space-y-2 flex flex-col justify-between">
                  <img src={p.images[0]} alt="" className="w-full h-32 object-cover rounded-xl" />
                  <div>
                    <span className="text-[9px] text-[#C8A97E] uppercase block">{p.frameShape}</span>
                    <h5 className="font-editorial text-sm font-bold text-white line-clamp-1">{p.name}</h5>
                    <div className="text-xs font-bold text-white mt-0.5">₹{p.price}</div>
                  </div>

                  <div className="pt-2 flex flex-col gap-1.5">
                    <button
                      onClick={() => {
                        setActiveModal(null);
                        openVirtualTryOn(p);
                      }}
                      className="w-full py-1.5 rounded-full bg-[#C8A97E] text-black text-[9px] font-bold tracking-widest uppercase flex items-center justify-center space-x-1"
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
              <button onClick={() => setActiveModal(null)} className="px-6 py-3 rounded-full bg-white text-black font-bold uppercase tracking-widest">
                EXPLORE CATALOG
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
