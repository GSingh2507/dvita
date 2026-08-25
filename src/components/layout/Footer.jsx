import React from 'react';
import { useDvita } from '../../context/DvitaContext';
import { ArrowRight, ShieldCheck, MapPin, Sparkles, Phone, Mail } from 'lucide-react';

export const Footer = () => {
  const { setActiveModal, setFilters, setActiveView } = useDvita();

  return (
    <footer className="bg-[#0D0D0D] text-[#FBF9F5] pt-16 pb-12 border-t border-[#262626]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Top Newsletter & Brand Statement Bar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 border-b border-[#262626] pb-12">
          <div className="lg:col-span-6 space-y-4">
            <span className="font-editorial text-3xl sm:text-4xl font-black tracking-[0.2em] block text-white">
              DVITA
            </span>
            <p className="text-sm font-light text-[#A3A3A3] max-w-md leading-relaxed">
              An intelligent eyewear destination where fashion, vision and technology meet. Crafted for discerning eyes, built with aerospace titanium and Italian bio-acetate.
            </p>
          </div>

          <div className="lg:col-span-6 space-y-4 flex flex-col justify-center">
            <span className="text-xs font-mono uppercase tracking-widest text-[#C8A97E]">
              JOIN THE DVITA PRIVATE CLUB
            </span>
            <div className="flex max-w-md">
              <input
                type="email"
                placeholder="Enter your email address..."
                className="bg-[#171717] border border-[#333333] rounded-l-full px-4 py-3 text-xs text-white placeholder-[#737373] focus:outline-none focus:border-[#C8A97E] w-full"
              />
              <button className="bg-[#C8A97E] hover:bg-[#B89768] text-black font-mono font-bold text-xs px-6 rounded-r-full flex items-center space-x-2 transition">
                <span>SUBSCRIBE</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
            <span className="text-[10px] font-mono text-[#737373]">
              Receive early access to limited edition titanium drops & styling invitations.
            </span>
          </div>
        </div>

        {/* Directory Columns */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-xs font-mono">
          <div className="space-y-3">
            <span className="text-[#C8A97E] uppercase tracking-widest font-bold block text-[11px]">
              Shop Collections
            </span>
            <ul className="space-y-2 text-[#A3A3A3]">
              <li>
                <button onClick={() => { setFilters(f => ({ ...f, category: 'Sunglasses' })); setActiveView('storefront'); }} className="hover:text-white transition">
                  Polarised Sunglasses
                </button>
              </li>
              <li>
                <button onClick={() => { setFilters(f => ({ ...f, category: 'Eyeglasses' })); setActiveView('storefront'); }} className="hover:text-white transition">
                  Prescription Eyeglasses
                </button>
              </li>
              <li>
                <button onClick={() => { setFilters(f => ({ ...f, category: 'Eyeglasses' })); setActiveView('storefront'); }} className="hover:text-white transition">
                  Blue Light Screen Glasses
                </button>
              </li>
              <li>
                <button onClick={() => { setFilters(f => ({ ...f, category: 'Kids' })); setActiveView('storefront'); }} className="hover:text-white transition">
                  Junior & Kids Eyewear
                </button>
              </li>
              <li>
                <button onClick={() => { setFilters(f => ({ ...f, category: 'Premium' })); setActiveView('storefront'); }} className="hover:text-white transition text-[#C8A97E]">
                  18K Gold & Titanium Series
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <span className="text-[#C8A97E] uppercase tracking-widest font-bold block text-[11px]">
              Optical Innovation
            </span>
            <ul className="space-y-2 text-[#A3A3A3]">
              <li>
                <button onClick={() => setActiveModal('virtualTryOn')} className="hover:text-white transition">
                  Virtual 3D Try-On
                </button>
              </li>
              <li>
                <button onClick={() => setActiveModal('aiStylist')} className="hover:text-white transition">
                  AI Frame Stylist
                </button>
              </li>
              <li>
                <button onClick={() => setActiveModal('faceShape')} className="hover:text-white transition">
                  Face Shape Analyzer
                </button>
              </li>
              <li>
                <button onClick={() => setActiveModal('customerDashboard')} className="hover:text-white transition">
                  Prescription Vault
                </button>
              </li>
              <li>
                <button onClick={() => setActiveModal('storeLocator')} className="hover:text-white transition">
                  Book Optometrist Eye Test
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <span className="text-[#C8A97E] uppercase tracking-widest font-bold block text-[11px]">
              Services & Stores
            </span>
            <ul className="space-y-2 text-[#A3A3A3]">
              <li>
                <button onClick={() => setActiveModal('storeLocator')} className="hover:text-white transition flex items-center space-x-1">
                  <MapPin className="w-3 h-3 text-[#C8A97E]" />
                  <span>Flagship Boutiques</span>
                </button>
              </li>
              <li>
                <button onClick={() => setActiveModal('qrScanner')} className="hover:text-white transition">
                  In-Store Frame QR Scan
                </button>
              </li>
              <li>
                <button onClick={() => setActiveView('smartMirror')} className="hover:text-white transition">
                  Retail Smart Mirror Kiosk
                </button>
              </li>
              <li>
                <button onClick={() => setActiveModal('customerDashboard')} className="hover:text-white transition">
                  DVITA Circle Rewards
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <span className="text-[#C8A97E] uppercase tracking-widest font-bold block text-[11px]">
              Customer Care
            </span>
            <div className="space-y-2 text-[#A3A3A3]">
              <div className="flex items-center space-x-2">
                <Phone className="w-3.5 h-3.5 text-[#C8A97E]" />
                <span>+91 1800 420 9900</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-3.5 h-3.5 text-[#C8A97E]" />
                <span>concierge@dvita.com</span>
              </div>
              <p className="text-[10px] text-[#737373] pt-2">
                Mon - Sun: 10:00 AM - 9:00 PM IST
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Disclaimer Bar */}
        <div className="border-t border-[#262626] pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] font-mono text-[#737373] gap-4">
          <div>
            © 2026 DVITA Eyewear Pvt. Ltd. All rights reserved. Powered by GrowGlobal.
          </div>
          <div className="flex items-center space-x-4">
            <span className="hover:text-white cursor-pointer">Privacy Policy</span>
            <span>•</span>
            <span className="hover:text-white cursor-pointer">Terms of Service</span>
            <span>•</span>
            <span className="hover:text-white cursor-pointer">Optical Disclaimers</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
