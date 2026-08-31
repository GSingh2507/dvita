import React, { useState } from 'react';
import { usePujaConnect } from '../../context/PujaConnectContext';
import { MessageSquare, Phone, Send, Flame, Heart, Handshake, Store, MapPin, Clock, Edit3, Plus, CheckCircle2, DollarSign } from 'lucide-react';

export const WhatsAppChatbot = () => {
  const { selectedCommittee, addSponsorLead, setActiveTab, businesses } = usePujaConnect();
  
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'bot',
      text: `🙏 Namaskar! Welcome to ${selectedCommittee.name} (Durgapur). How may I assist you today?`,
      time: '10:00 AM'
    }
  ]);

  const [donationModalOpen, setDonationModalOpen] = useState(false);
  const [donationSuccess, setDonationSuccess] = useState(false);

  const menuOptions = [
    { id: 'timings', label: '🕐 Puja Timings & Anjali' },
    { id: 'events', label: "🎭 Today's Cultural Events" },
    { id: 'bhog', label: '🍱 Bhog Schedule' },
    { id: 'location', label: '📍 Pandal Location & Directions' },
    { id: 'parking', label: '🚗 Parking Info' },
    { id: 'donate', label: '❤️ Donate to Puja' },
    { id: 'sponsor', label: '🤝 Sponsor Our Puja' },
    { id: 'offers', label: '🛍️ Nearby Business Offers' },
    { id: 'contact', label: '📞 Contact Committee' }
  ];

  const handleMenuClick = (opt) => {
    const userMsg = { id: Date.now(), sender: 'user', text: opt.label, time: '10:02 AM' };
    let botReplyText = "";

    if (opt.id === 'timings') {
      botReplyText = `🙏 *Maha Ashtami Anjali*: ${selectedCommittee.anjaliTime}\n*Maha Navami Bhog*: ${selectedCommittee.bhogTime}\n📍 Address: ${selectedCommittee.address}`;
    } else if (opt.id === 'events') {
      botReplyText = `🎭 *Today's Highlight Event*:\nGrand Dhunuchi Dance Competition (07:30 PM at Main Stage)\n✨ *Powered by ABC Jewellery Durgapur*`;
    } else if (opt.id === 'bhog') {
      botReplyText = `🍱 *Bhog Coupon Distribution*:\nDate: Oct 18, 2026 @ 1:00 PM\nMenu: Khichudi, Labra, Payesh, Chutney & Rosogolla.`;
    } else if (opt.id === 'location') {
      botReplyText = `📍 Location: ${selectedCommittee.address}\n🗺️ Google Maps Link: https://maps.google.com/?q=${selectedCommittee.area}+Durgapur`;
    } else if (opt.id === 'parking') {
      botReplyText = `🚗 Dedicated parking available at Central Park Gate 2 (Free entry for devotees).`;
    } else if (opt.id === 'donate') {
      setDonationModalOpen(true);
      botReplyText = `❤️ Thank you for your devotion! Select donation amount below to receive digital e-receipt.`;
    } else if (opt.id === 'sponsor') {
      addSponsorLead({
        businessName: "WhatsApp Visitor Enquiry",
        contactPerson: "Visitor",
        phone: "+91 98321 44000",
        committeeId: selectedCommittee.id,
        committeeName: selectedCommittee.name,
        opportunityTitle: "Sponsor Enquiry via WhatsApp Chatbot",
        amount: 20000,
        stage: "NEW",
        assignedTo: "Rahul Sharma (Sales Exec)",
        notes: "Enquiry submitted directly via WhatsApp chatbot."
      });
      botReplyText = `🤝 Thank you! Your sponsorship enquiry for ${selectedCommittee.name} has been received. Our team will contact you shortly.`;
    } else if (opt.id === 'offers') {
      botReplyText = `🛍️ *Puja Special Nearby Offers*:\n1. *ABC Jewellery*: 25% Off Making Charges\n2. *Royal Bengal Restaurant*: Maha Thali @ ₹499\n3. *StyleBazaar*: Buy 2 Get 1 Free Saree`;
    } else if (opt.id === 'contact') {
      botReplyText = `📞 *Secretary*: ${selectedCommittee.secretary}\nPhone: ${selectedCommittee.phone}\nEmail: ${selectedCommittee.email}`;
    }

    const botMsg = { id: Date.now() + 1, sender: 'bot', text: botReplyText, time: '10:02 AM' };
    setMessages(prev => [...prev, userMsg, botMsg]);
  };

  return (
    <div className="max-w-[1600px] mx-auto p-4 sm:p-6 space-y-6 font-sans">
      
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-200 pb-4 gap-4">
        <div>
          <span className="text-xs font-semibold text-emerald-600 uppercase tracking-wider block font-heading">WHATSAPP CHATBOT AUTOMATION</span>
          <h1 className="font-heading text-3xl font-extrabold text-slate-900">
            WhatsApp Assistant & Analytics
          </h1>
          <p className="text-xs text-slate-500 mt-1">Interactive visitor chatbot simulator for {selectedCommittee.name}</p>
        </div>
      </div>

      {/* Analytics KPI Ribbon */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3 text-xs font-sans">
        <div className="saas-card p-3.5 rounded-2xl border-l-4 border-l-emerald-600">
          <span className="text-slate-400 font-bold uppercase text-[9px] block">CONVERSATIONS</span>
          <strong className="font-heading text-xl font-extrabold text-slate-900">18,420</strong>
        </div>
        <div className="saas-card p-3.5 rounded-2xl border-l-4 border-l-indigo-600">
          <span className="text-slate-400 font-bold uppercase text-[9px] block">UNIQUE USERS</span>
          <strong className="font-heading text-xl font-extrabold text-indigo-600">12,850</strong>
        </div>
        <div className="saas-card p-3.5 rounded-2xl border-l-4 border-l-amber-600">
          <span className="text-slate-400 font-bold uppercase text-[9px] block">SPONSOR LEADS</span>
          <strong className="font-heading text-xl font-extrabold text-amber-600">342 Leads</strong>
        </div>
        <div className="saas-card p-3.5 rounded-2xl border-l-4 border-l-rose-600">
          <span className="text-slate-400 font-bold uppercase text-[9px] block">OFFER CLICKS</span>
          <strong className="font-heading text-xl font-extrabold text-rose-600">1,280 Clicks</strong>
        </div>
        <div className="saas-card p-3.5 rounded-2xl border-l-4 border-l-indigo-500">
          <span className="text-slate-400 font-bold uppercase text-[9px] block">BHOG ENQUIRIES</span>
          <strong className="font-heading text-xl font-extrabold text-slate-900">4,280</strong>
        </div>
        <div className="saas-card p-3.5 rounded-2xl border-l-4 border-l-emerald-500">
          <span className="text-slate-400 font-bold uppercase text-[9px] block">DONATIONS</span>
          <strong className="font-heading text-xl font-extrabold text-emerald-600">620 Receipts</strong>
        </div>
      </div>

      {/* STAGE: PHONE SIMULATOR & MENU EDITOR GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left 6 Cols: WhatsApp Mobile Phone Frame Simulator */}
        <div className="lg:col-span-6 flex justify-center">
          <div className="w-full max-w-sm bg-slate-900 rounded-[40px] p-4 shadow-2xl border-4 border-slate-800 space-y-3 font-sans text-xs">
            
            {/* Phone Top Notch Bar */}
            <div className="flex justify-between items-center px-4 text-white text-[10px] pt-1">
              <span>9:41 AM</span>
              <div className="w-16 h-4 bg-slate-800 rounded-full mx-auto"></div>
              <span>100% 🔋</span>
            </div>

            {/* WhatsApp Header Bar */}
            <div className="bg-[#075E54] text-white p-3 rounded-2xl flex items-center space-x-3 shadow">
              <div className="w-9 h-9 rounded-full bg-emerald-700 flex items-center justify-center font-bold text-sm">
                <Flame className="w-5 h-5 text-amber-300 fill-amber-300" />
              </div>
              <div>
                <div className="font-bold text-sm leading-tight line-clamp-1">{selectedCommittee.name}</div>
                <span className="text-[10px] text-emerald-200">Official Puja Assistant • Online</span>
              </div>
            </div>

            {/* Chat Body Window */}
            <div className="h-[400px] bg-[#E5DDD5] rounded-2xl p-3 overflow-y-auto space-y-3">
              {messages.map(msg => (
                <div
                  key={msg.id}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[85%] p-3 rounded-2xl text-xs space-y-1 shadow-sm ${
                    msg.sender === 'user' ? 'bg-[#DCF8C6] text-slate-900 rounded-tr-none' : 'bg-white text-slate-900 rounded-tl-none'
                  }`}>
                    <p className="whitespace-pre-line leading-relaxed">{msg.text}</p>
                    <span className="text-[9px] text-slate-400 block text-right font-mono">{msg.time}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Interactive Menu Buttons inside Phone */}
            <div className="space-y-1.5 pt-1">
              <span className="text-[10px] text-slate-400 font-bold uppercase block px-1">Tap Menu Option to Test Bot:</span>
              <div className="grid grid-cols-2 gap-1.5">
                {menuOptions.map(opt => (
                  <button
                    key={opt.id}
                    onClick={() => handleMenuClick(opt)}
                    className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-medium text-[10px] text-left transition truncate border border-slate-700"
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* Right 6 Cols: Chatbot Monetization Logic & Analytics */}
        <div className="lg:col-span-6 space-y-6">
          <div className="saas-card p-6 rounded-3xl space-y-4">
            <h3 className="font-heading text-xl font-extrabold text-slate-900">Chatbot Monetization Rules</h3>
            
            <div className="space-y-3 text-xs">
              <div className="p-3.5 bg-slate-50 rounded-2xl space-y-1 border border-slate-200">
                <strong className="text-slate-900 font-bold block">1. 🤝 Sponsor Lead Capture</strong>
                <p className="text-slate-600 text-[11px]">Clicking "Sponsor Our Puja" automatically submits enquiry lead into Committee & GrowGlobal sales pipeline.</p>
              </div>

              <div className="p-3.5 bg-slate-50 rounded-2xl space-y-1 border border-slate-200">
                <strong className="text-slate-900 font-bold block">2. 🛍️ Nearby Business Promotion</strong>
                <p className="text-slate-600 text-[11px]">Clicking "Nearby Offers" presents featured business ads (ABC Jewellery, Royal Bengal Restaurant) and increments ad impressions.</p>
              </div>

              <div className="p-3.5 bg-slate-50 rounded-2xl space-y-1 border border-slate-200">
                <strong className="text-slate-900 font-bold block">3. 🎭 Event Sponsorship Placement</strong>
                <p className="text-slate-600 text-[11px]">Viewing event schedules shows "Powered by ABC Jewellery" sponsor branding.</p>
              </div>

              <div className="p-3.5 bg-slate-50 rounded-2xl space-y-1 border border-slate-200">
                <strong className="text-slate-900 font-bold block">4. ❤️ Online Donation Integration</strong>
                <p className="text-slate-600 text-[11px]">Visitors can donate ₹101, ₹501, ₹1001 directly to committee with instant digital e-receipt.</p>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Donation Simulator Modal */}
      {donationModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-md flex items-center justify-center p-4 font-sans">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 space-y-4 text-slate-900 text-xs">
            <h3 className="font-heading font-extrabold text-xl">❤️ Donate to {selectedCommittee.name}</h3>
            
            {donationSuccess ? (
              <div className="py-6 text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                <div className="font-bold text-slate-900 text-base">Donation Receipt Generated!</div>
                <p className="text-slate-500">Thank you for your generous contribution to {selectedCommittee.name}. E-receipt sent on WhatsApp.</p>
                <button onClick={() => { setDonationSuccess(false); setDonationModalOpen(false); }} className="px-6 py-2.5 rounded-full bg-slate-900 text-white font-bold uppercase">Close</button>
              </div>
            ) : (
              <div className="space-y-3">
                <span className="text-slate-500 block">Select Donation Amount:</span>
                <div className="grid grid-cols-3 gap-2">
                  {['₹101', '₹501', '₹1,001'].map(amt => (
                    <button
                      key={amt}
                      onClick={() => setDonationSuccess(true)}
                      className="p-3 rounded-2xl bg-indigo-50 border border-indigo-200 text-indigo-700 font-bold text-sm hover:bg-indigo-600 hover:text-white transition"
                    >
                      {amt}
                    </button>
                  ))}
                </div>

                <div className="pt-3 flex justify-end">
                  <button onClick={() => setDonationModalOpen(false)} className="px-4 py-2 rounded-full bg-slate-100 text-slate-700">Cancel</button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
};
