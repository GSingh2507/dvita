import React, { useState } from 'react';
import { usePujaConnect } from '../../context/PujaConnectContext';
import { Flame, Send, MessageSquare, Phone, Heart, Utensils, Calendar, MapPin, Car, HelpCircle, ArrowLeft, RefreshCcw } from 'lucide-react';

export const PublicChatbotPage = () => {
  const { selectedCommittee, answerBotQuestion, setActiveTab } = usePujaConnect();
  
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'bot',
      text: `🙏 নমস্কার!\n\n${selectedCommittee.name}-তে আপনাকে স্বাগতম।\nপুজো সম্পর্কে যেকোনো তথ্য জানতে আমাকে প্রশ্ন করুন।\n\nWelcome! Ask me anything about the Puja.`,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  const [inputQuery, setInputQuery] = useState('');

  const quickButtons = [
    { label: '🙏 Anjali', query: 'আজ অঞ্জলি কখন?' },
    { label: '🍱 Bhog', query: 'কাল ভোগ কখন পাওয়া যাবে?' },
    { label: "🎭 Today's Events", query: 'আজ কি অনুষ্ঠান আছে?' },
    { label: '🕐 Puja Timings', query: 'পুজোর সময়সূচি কি?' },
    { label: '📍 Location', query: 'পুজো কোথায় হচ্ছে?' },
    { label: '🚗 Parking', query: 'পার্কিং কোথায়?' },
    { label: '📞 Contact', query: 'জরুরি হেল্প নম্বর কি?' }
  ];

  const handleSend = (textToSend = inputQuery) => {
    if (!textToSend.trim()) return;

    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text: textToSend,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const botAnswer = answerBotQuestion(textToSend, selectedCommittee.id);

    const botMsg = {
      id: Date.now() + 1,
      sender: 'bot',
      text: botAnswer.text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg, botMsg]);
    setInputQuery('');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans flex flex-col justify-between selection:bg-[#4F46E5] selection:text-white">
      
      {/* Mobile Header Bar */}
      <header className="bg-slate-900 border-b border-slate-800 p-4 sticky top-0 z-30 flex items-center justify-between shadow-md">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#4F46E5] to-[#E11D48] flex items-center justify-center text-white font-black shadow">
            <Flame className="w-5 h-5 fill-amber-300 text-amber-300" />
          </div>
          <div>
            <div className="font-heading font-extrabold text-base text-white leading-tight flex items-center space-x-2">
              <span className="truncate max-w-[200px] sm:max-w-md">{selectedCommittee.name}</span>
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping shrink-0"></span>
            </div>
            <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider block">
              🟢 ONLINE • OFFICIAL PUJA BOT 2026
            </span>
          </div>
        </div>

        <button
          onClick={() => setActiveTab('dashboard')}
          className="px-3.5 py-1.5 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold transition flex items-center space-x-1"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>ADMIN</span>
        </button>
      </header>

      {/* Chat Messages Body */}
      <main className="flex-1 max-w-2xl w-full mx-auto p-4 space-y-4 overflow-y-auto font-sans text-xs">
        
        {/* Date Divider */}
        <div className="text-center">
          <span className="px-3 py-1 rounded-full bg-slate-900 text-slate-400 text-[10px] font-mono border border-slate-800">
            TODAY • VERIFIED PUJA KNOWLEDGE BASE
          </span>
        </div>

        {messages.map(msg => (
          <div
            key={msg.id}
            className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`max-w-[85%] sm:max-w-[75%] p-4 rounded-3xl text-xs space-y-1.5 shadow-xl ${
              msg.sender === 'user'
                ? 'bg-indigo-600 text-white rounded-tr-none'
                : 'bg-slate-900 border border-slate-800 text-slate-100 rounded-tl-none'
            }`}>
              <p className="whitespace-pre-line leading-relaxed text-sm font-sans">{msg.text}</p>
              <span className="text-[9px] text-slate-400 block text-right font-mono">{msg.time}</span>
            </div>
          </div>
        ))}

      </main>

      {/* Footer Controls & Quick Action Buttons */}
      <footer className="bg-slate-900 border-t border-slate-800 p-4 sticky bottom-0 z-30 max-w-2xl w-full mx-auto space-y-3 font-sans">
        
        {/* Quick Action Pills */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-1 text-xs">
          {quickButtons.map((btn, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(btn.query)}
              className="px-3 py-1.5 rounded-full bg-slate-800 hover:bg-indigo-900 hover:border-indigo-600 border border-slate-700 text-white font-semibold whitespace-nowrap transition"
            >
              {btn.label}
            </button>
          ))}
        </div>

        {/* Text Input Box */}
        <form onSubmit={(e) => { e.preventDefault(); handleSend(); }} className="flex items-center space-x-2">
          <input
            type="text"
            placeholder="Type in Bengali or English (e.g. আজ অঞ্জলি কখন? / What time is Anjali?)"
            value={inputQuery}
            onChange={(e) => setInputQuery(e.target.value)}
            className="flex-1 bg-slate-950 border border-slate-800 rounded-full px-5 py-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
          />
          <button
            type="submit"
            className="w-11 h-11 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white flex items-center justify-center transition shadow-lg shrink-0"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>

        {/* Powered By Branding */}
        <div className="text-center text-[10px] text-slate-500 font-mono pt-1">
          🪔 <strong>PUJA BOT 2026</strong> • Powered by GrowGlobal Strategies Pvt. Ltd.
        </div>
      </footer>

    </div>
  );
};
