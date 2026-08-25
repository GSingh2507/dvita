import React, { useState } from 'react';
import { useDvita } from '../../context/DvitaContext';
import { QrCode, X, CheckCircle2, Sparkles, Camera, ShoppingBag } from 'lucide-react';

export const QrScannerModal = () => {
  const { activeModal, setActiveModal, products, addToCart, openVirtualTryOn } = useDvita();
  const [scanned, setScanned] = useState(false);
  const scannedProduct = products[0]; // DVITA Sorrento Aviator

  if (activeModal !== 'qrScanner') return null;

  const handleScanSimulate = () => {
    setScanned(true);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-[#0D0D0D] border border-[#262626] rounded-3xl max-w-lg w-full p-6 text-[#FBF9F5] shadow-2xl space-y-6 relative overflow-hidden">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#262626] pb-3">
          <div className="flex items-center space-x-2">
            <QrCode className="w-5 h-5 text-[#C8A97E]" />
            <h3 className="font-editorial text-lg font-bold text-white uppercase tracking-wide">
              IN-STORE FRAME QR SCANNER
            </h3>
          </div>
          <button onClick={() => { setScanned(false); setActiveModal(null); }} className="p-1 text-gray-400 hover:text-white">
            <X className="w-6 h-6" />
          </button>
        </div>

        {!scanned ? (
          <div className="bg-[#141414] border border-[#262626] rounded-2xl p-8 text-center space-y-6">
            <div className="w-48 h-48 mx-auto border-2 border-dashed border-[#C8A97E] rounded-2xl flex flex-col items-center justify-center relative overflow-hidden bg-black/50">
              <QrCode className="w-20 h-20 text-[#C8A97E] animate-pulse" />
              <div className="absolute inset-x-0 h-1 bg-[#C8A97E] shadow-lg animate-bounce top-1/2"></div>
            </div>

            <p className="text-xs font-mono text-gray-400">
              Point camera at any DVITA frame tag in-store to inspect optical specs & local inventory stock.
            </p>

            <button
              onClick={handleScanSimulate}
              className="px-6 py-3 rounded-full bg-[#C8A97E] text-black font-mono font-bold text-xs uppercase tracking-widest hover:bg-[#B89768] transition"
            >
              SIMULATE SCAN: DVITA SORRENTO AVIATOR
            </button>
          </div>
        ) : (
          <div className="bg-[#141414] border border-[#C8A97E]/40 rounded-2xl p-5 space-y-4 font-mono text-xs">
            <div className="flex items-center space-x-3 border-b border-[#262626] pb-3">
              <img src={scannedProduct.images[0]} alt="" className="w-20 h-20 object-cover rounded-xl bg-black" />
              <div>
                <span className="text-[10px] text-[#C8A97E] uppercase font-bold block">{scannedProduct.category}</span>
                <h4 className="font-editorial text-lg font-bold text-white">{scannedProduct.name}</h4>
                <div className="text-sm font-bold text-white mt-0.5">₹{scannedProduct.price}</div>
              </div>
            </div>

            <div className="space-y-1.5 text-gray-300 text-[11px]">
              <div className="flex justify-between">
                <span>In-Store Stock Status:</span>
                <strong className="text-emerald-400">AVAILABLE TODAY (3 Units)</strong>
              </div>
              <div className="flex justify-between">
                <span>Material:</span>
                <strong className="text-white">{scannedProduct.material}</strong>
              </div>
              <div className="flex justify-between">
                <span>Lens Protection:</span>
                <strong className="text-white">Polarised UV400</strong>
              </div>
            </div>

            <div className="pt-2 flex items-center space-x-2">
              <button
                onClick={() => {
                  setActiveModal(null);
                  openVirtualTryOn(scannedProduct);
                }}
                className="flex-1 py-3 rounded-full bg-white text-black font-bold text-xs uppercase tracking-widest hover:bg-[#C8A97E] transition flex items-center justify-center space-x-1"
              >
                <Camera className="w-4 h-4" />
                <span>TRY VIRTUALLY</span>
              </button>

              <button
                onClick={() => {
                  addToCart(scannedProduct, scannedProduct.colors[0]);
                  setActiveModal('cart');
                }}
                className="flex-1 py-3 rounded-full bg-[#C8A97E] text-black font-bold text-xs uppercase tracking-widest hover:bg-[#B89768] transition flex items-center justify-center space-x-1"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>RESERVE FRAME</span>
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
