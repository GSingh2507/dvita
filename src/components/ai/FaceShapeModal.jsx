import React, { useState } from 'react';
import { useDvita } from '../../context/DvitaContext';
import { Sparkles, X } from 'lucide-react';

export const FaceShapeModal = () => {
  const { activeModal, setActiveModal, setFilters, setActiveView } = useDvita();
  const [analyzing, setAnalyzing] = useState(false);
  const [detectedShape, setDetectedShape] = useState('Oval');

  if (activeModal !== 'faceShape') return null;

  const faceShapes = [
    { shape: 'Oval', bestFrames: 'Wayfarer, Aviator, Round, Square', desc: 'Balanced proportions. Almost all frame shapes complement an oval face geometry.' },
    { shape: 'Round', bestFrames: 'Square, Rectangle, Cat-eye', desc: 'Angular and rectangular frames add structure and contrast to rounded contours.' },
    { shape: 'Square', bestFrames: 'Round, Aviator, Oval', desc: 'Curved and round frames soften strong jawlines and angular proportions.' },
    { shape: 'Heart', bestFrames: 'Cat-eye, Round, Light Titanium Wire', desc: 'Lightweight or bottom-heavy frames balance a wider forehead and narrower chin.' },
    { shape: 'Diamond', bestFrames: 'Cat-eye, Oval, Browline', desc: 'Softened curves highlight high cheekbones while balancing forehead and jawline.' }
  ];

  const handleScan = () => {
    setAnalyzing(true);
    setTimeout(() => {
      setAnalyzing(false);
      const shapes = ['Oval', 'Round', 'Square', 'Heart', 'Diamond'];
      setDetectedShape(shapes[Math.floor(Math.random() * shapes.length)]);
    }, 1200);
  };

  const selectedInfo = faceShapes.find(f => f.shape === detectedShape) || faceShapes[0];

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 font-sans">
      <div className="bg-[#0A1128] border border-[#1E293B] rounded-3xl max-w-2xl w-full p-6 sm:p-8 text-[#F0F7FF] shadow-2xl space-y-6 relative overflow-hidden">
        
        <div className="flex items-center justify-between border-b border-[#1E293B] pb-3">
          <div className="flex items-center space-x-2">
            <Sparkles className="w-5 h-5 text-[#38BDF8]" />
            <h3 className="text-xl font-bold text-white uppercase tracking-wide">
              AI FACE SHAPE ANALYZER
            </h3>
          </div>
          <button onClick={() => setActiveModal(null)} className="p-1 text-gray-400 hover:text-white">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Scan Stage Viewport */}
        <div className="bg-[#0F172A] border border-[#1E293B] rounded-2xl p-6 text-center space-y-4 relative overflow-hidden">
          <div className="w-48 h-48 mx-auto rounded-full border-4 border-dashed border-[#38BDF8]/60 overflow-hidden relative flex items-center justify-center shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80"
              alt="Face Scan Portrait"
              className="w-full h-full object-cover"
            />
            {analyzing && (
              <div className="absolute inset-0 bg-[#0284C7]/25 backdrop-blur-xs flex items-center justify-center">
                <span className="text-xs font-bold text-white bg-black/80 px-3 py-1 rounded-full animate-pulse">
                  ANALYZING GEOMETRY...
                </span>
              </div>
            )}
          </div>

          <button
            onClick={handleScan}
            disabled={analyzing}
            className="px-6 py-3 rounded-full bg-[#0284C7] text-white font-bold text-xs uppercase tracking-wider hover:bg-[#0369A1] transition"
          >
            {analyzing ? 'ANALYZING...' : 'RE-SCAN FACE GEOMETRY'}
          </button>
        </div>

        {/* Results Card */}
        <div className="bg-[#0F172A] p-5 rounded-2xl border border-[#38BDF8]/40 space-y-2 text-xs">
          <div className="flex justify-between items-center">
            <span className="text-[10px] text-[#38BDF8] uppercase font-bold tracking-wider">CLASSIFIED GEOMETRY</span>
            <span className="px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 font-bold border border-emerald-800 text-[10px]">
              CONFIDENCE 96%
            </span>
          </div>

          <div className="text-2xl font-black text-white">{selectedInfo.shape} Face Structure</div>
          <p className="text-gray-300 leading-relaxed">{selectedInfo.desc}</p>
          <div className="pt-2 text-[#38BDF8] font-bold">
            Recommended Frame Shapes: {selectedInfo.bestFrames}
          </div>
        </div>

        {/* Action Button */}
        <div className="flex justify-end pt-2">
          <button
            onClick={() => {
              setFilters(f => ({ ...f, faceShape: detectedShape }));
              setActiveModal(null);
              setActiveView('storefront');
              const elem = document.getElementById('catalog-section');
              if (elem) elem.scrollIntoView({ behavior: 'smooth' });
            }}
            className="px-8 py-3.5 rounded-full bg-white text-black font-bold text-xs uppercase tracking-wider hover:bg-[#38BDF8] transition shadow-xl"
          >
            SHOW MATCHING FRAMES FOR {detectedShape.toUpperCase()} FACE
          </button>
        </div>

        <p className="text-[10px] text-gray-400 text-center">
          * Recommendations are style suggestions and may not reflect professional optical advice.
        </p>

      </div>
    </div>
  );
};
