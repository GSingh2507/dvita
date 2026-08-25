import React, { useState } from 'react';
import { useDvita } from '../../context/DvitaContext';
import { QrCode, X, Camera, ShoppingBag } from 'lucide-react';

export const QrScannerModal = () => {
  const { activeModal, setActiveModal, products, addToCart, openVirtualTryOn } = useDvita();
  const [scanned, setScanned] = useState(false);
  const scannedProduct = products[0];

  if (activeModal !== 'qrScanner') return null;

  const handleScanSimulate = () => {
    setScanned(true);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 font-sans">
      <div className="bg-[#0A1128] border border-[#1E293B] rounded-3xl max-w-lg w-full p-6 text-[#F0F7FF] shadow-2xl space-y-6 relative overflow-hidden">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#1E293B] pb-3">
          <div className="flex items-center space-x-2">
            <QrCode className="w-5 h-5 text-[#38BDF8]" />
            <h3 className="text-lg font-bold text-white uppercase tracking-wide">
              IN-STORE FRAME QR SCANNER
            </h3>
          </div>
          <button onClick={() => { setScanned(false); setActiveModal(null); }} className="p-1 text-gray-400 hover:text-white">
            <X className="w-6 h-6" />
          </button>
        </div>

        {!scanned ? (
          <div className="bg-[#0F172A] border border-[#1E293B] rounded-2xl p-8 text-center space-y-6">
            <div className="w-48 h-48 mx-auto border-2 border-dashed border-[#38BDF8] rounded-2xl flex flex-col items-center justify-center relative overflow-hidden bg-black/50">
              <QrCode className="w-20 h-20 text-[#38BDF8] animate-pulse" />
              <div className="absolute inset-x-0 h-1 bg-[#38BDF8] shadow-lg animate-bounce top-1/2"></div>
            </div>

            <p className="text-xs text-gray-400">
              Point camera at any DVITA frame tag in-store to inspect optical specs & local inventory stock.
            </p>

            <button
              onClick={handleScanSimulate}
              className="px-6 py-3 rounded-full bg-[#0284C7] text-white font-bold text-xs uppercase tracking-wider hover:bg-[#0369A1] transition"
            >
              SIMULATE SCAN: DVITA SORRENTO AVIATOR
            </button>
          </div>
        ) : (
          <div className="bg-[#0F172A] border border-[#38BDF8]/40 rounded-2xl p-5 space-y-4 text-xs">
            <div className="flex items-center space-x-3 border-b border-[#1E293B] pb-3">
              <img src={scannedProduct.images[0]} alt="" className="w-20 h-20 object-cover rounded-xl bg-black" />
              <div>
                <span className="text-[10px] text-[#38BDF8] uppercase font-bold block">{scannedProduct.category}</span>
                <h4 className="text-lg font-bold text-white">{scannedProduct.name}</h4>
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
                className="flex-1 py-3 rounded-full bg-white text-black font-bold text-xs uppercase tracking-wider hover:bg-[#38BDF8] transition flex items-center justify-center space-x-1"
              >
                <Camera className="w-4 h-4" />
                <span>TRY VIRTUALLY</span>
              </button>

              <button
                onClick={() => {
                  addToCart(scannedProduct, scannedProduct.colors[0]);
                  setActiveModal('cart');
                }}
                className="flex-1 py-3 rounded-full bg-[#0284C7] text-white font-bold text-xs uppercase tracking-wider hover:bg-[#0369A1] transition flex items-center justify-center space-x-1"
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
