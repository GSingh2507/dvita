import React from 'react';
import { useDvita } from '../../context/DvitaContext';
import { ArrowRight, MapPin, Phone, Mail } from 'lucide-react';

export const Footer = () => {
  const { setActiveModal, setFilters, setActiveView } = useDvita();

  return (
    <footer className="bg-[#0F172A] text-[#F0F7FF] pt-16 pb-12 border-t border-[#1E293B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Top Newsletter & Brand Statement Bar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 border-b border-[#1E293B] pb-12">
          <div className="lg:col-span-6 space-y-4">
            <span className="font-extrabold text-3xl sm:text-4xl tracking-[0.15em] block text-white">
              DVITA
            </span>
            <p className="text-sm font-normal text-[#94A3B8] max-w-md leading-relaxed">
              An intelligent eyewear destination in a modern blue aesthetic where fashion, vision and technology meet. Crafted for discerning eyes.
            </p>
          </div>

          <div className="lg:col-span-6 space-y-4 flex flex-col justify-center">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#38BDF8]">
              JOIN THE DVITA PRIVATE CLUB
            </span>
            <div className="flex max-w-md">
              <input
                type="email"
                placeholder="Enter your email address..."
                className="bg-[#1E293B] border border-[#334155] rounded-l-full px-4 py-3 text-xs text-white placeholder-[#64748B] focus:outline-none focus:border-[#38BDF8] w-full"
              />
              <button className="bg-[#0284C7] hover:bg-[#0369A1] text-white font-bold text-xs px-6 rounded-r-full flex items-center space-x-2 transition">
                <span>SUBSCRIBE</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
            <span className="text-[10px] text-[#64748B]">
              Receive early access to limited edition titanium drops & styling invitations.
            </span>
          </div>
        </div>

        {/* Directory Columns */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-xs font-sans">
          <div className="space-y-3">
            <span className="text-[#38BDF8] uppercase tracking-widest font-bold block text-[11px]">
              Shop Collections
            </span>
            <ul className="space-y-2 text-[#94A3B8]">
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
                <button onClick={() => { setFilters(f => ({ ...f, category: 'Premium' })); setActiveView('storefront'); }} className="hover:text-white transition text-[#38BDF8]">
                  Titanium Series
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <span className="text-[#38BDF8] uppercase tracking-widest font-bold block text-[11px]">
              Optical Innovation
            </span>
            <ul className="space-y-2 text-[#94A3B8]">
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
            <span className="text-[#38BDF8] uppercase tracking-widest font-bold block text-[11px]">
              Services & Stores
            </span>
            <ul className="space-y-2 text-[#94A3B8]">
              <li>
                <button onClick={() => setActiveModal('storeLocator')} className="hover:text-white transition flex items-center space-x-1">
                  <MapPin className="w-3 h-3 text-[#38BDF8]" />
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
            <span className="text-[#38BDF8] uppercase tracking-widest font-bold block text-[11px]">
              Customer Care
            </span>
            <div className="space-y-2 text-[#94A3B8]">
              <div className="flex items-center space-x-2">
                <Phone className="w-3.5 h-3.5 text-[#38BDF8]" />
                <span>+91 1800 420 9900</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-3.5 h-3.5 text-[#38BDF8]" />
                <span>concierge@dvita.com</span>
              </div>
              <p className="text-[10px] text-[#64748B] pt-2">
                Mon - Sun: 10:00 AM - 9:00 PM IST
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Disclaimer Bar */}
        <div className="border-t border-[#1E293B] pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-[#64748B] gap-4">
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
