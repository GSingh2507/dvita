import React, { useState } from 'react';
import { usePujaConnect } from '../../context/PujaConnectContext';
import { Bot, Sparkles, Languages, Share2, FileText, Send, Copy, Check } from 'lucide-react';

export const AiAssistant = () => {
  const { selectedCommittee } = usePujaConnect();
  
  const [activeTab, setActiveTab] = useState('announcement'); // 'announcement' | 'ask' | 'social' | 'proposal'
  const [inputEvent, setInputEvent] = useState('Dhunuchi dance competition tomorrow at 7:30 PM sponsored by ABC Jewellery');
  const [copied, setCopied] = useState(false);

  const [generatedOutput, setGeneratedOutput] = useState({
    bengali: "📢 বিশেষ ঘোষণা: আগামীকাল সন্ধ্যা ৭:৩০ মিনিটে সিটি সেন্টার সার্বজনীন দুর্গা পূজা প্রাঙ্গণে অনুষ্ঠিত হতে চলেছে শুভ ধনুচি নৃত্য প্রতিযোগিতা। স্পন্সর: এ.বি.সি জুয়েলারি দুর্গাপুর। সকল ভক্তদের উপস্থিত থাকার জন্য অনুরোধ জানানো হচ্ছে।",
    english: "📢 Special Announcement: The Grand Dhunuchi Dance Competition will take place tomorrow at 7:30 PM at City Centre Sarbojanin Puja Grounds. Sponsored by ABC Jewellery Durgapur. All are cordially invited!",
    whatsapp: "🙏 *সিটি সেন্টার সার্বজনীন দুর্গা পূজা 2026*\n\n✨ *আগামীকালের মূল আকর্ষণ*:\n💃 **ধনুচি নৃত্য প্রতিযোগিতা**\n⏰ সময়: সন্ধ্যা ৭:৩০ মি.\n📍 স্থান: মূল মঞ্চ প্রাঙ্গণ\n\n🤝 স্পন্সর: *ABC Jewellery Durgapur*\n\nঅংশগ্রহণ করতে কল করুন: +91 94340 12890"
  });

  const handleGenerate = () => {
    // Generate fresh outputs based on inputEvent
    setGeneratedOutput({
      bengali: `📢 বিশেষ ঘোষণা: ${inputEvent}। সিটি সেন্টার সার্বজনীন দুর্গা পূজা কমিটির পক্ষ থেকে সকলকে আমন্ত্রণ জানানো হচ্ছে।`,
      english: `📢 Special Announcement: ${inputEvent}. You are cordially invited by ${selectedCommittee.name}!`,
      whatsapp: `🙏 *${selectedCommittee.name}*\n\n✨ *অনুষ্ঠান নির্দেশিকা*:\n${inputEvent}\n\n📍 স্থান: ${selectedCommittee.address}`
    });
  };

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-[1600px] mx-auto p-4 sm:p-6 space-y-6 font-sans">
      
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-200 pb-4 gap-4">
        <div>
          <span className="text-xs font-semibold text-indigo-600 uppercase tracking-wider block font-heading">AI GENERATIVE SUITE</span>
          <h1 className="font-heading text-3xl font-extrabold text-slate-900">
            Puja AI Assistant
          </h1>
          <p className="text-xs text-slate-500 mt-1">Multi-lingual announcement generator, social posts & sponsor proposal writer</p>
        </div>

        <div className="flex items-center space-x-2">
          {['announcement', 'ask', 'social', 'proposal'].map(t => (
            <button
              key={t}
              onClick={() => setActiveTab(t)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold uppercase transition ${
                activeTab === t ? 'bg-indigo-600 text-white shadow' : 'bg-white text-slate-700 border border-slate-200 hover:border-indigo-400'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Main Generator Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left 5 Cols: Input Controls */}
        <div className="lg:col-span-5 saas-card p-6 rounded-3xl space-y-4">
          <div className="flex items-center space-x-2 text-indigo-600">
            <Sparkles className="w-5 h-5 fill-indigo-600" />
            <h3 className="font-heading font-extrabold text-lg text-slate-900">AI Prompt Generator</h3>
          </div>

          <div className="space-y-3 text-xs">
            <div>
              <label className="text-slate-600 font-bold block mb-1">Event / Announcement Prompt:</label>
              <textarea
                rows={4}
                value={inputEvent}
                onChange={(e) => setInputEvent(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-900 focus:outline-none focus:border-indigo-600 font-sans"
              />
            </div>

            <button
              onClick={handleGenerate}
              className="w-full py-3.5 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs uppercase tracking-wider transition shadow-lg flex items-center justify-center space-x-2"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>GENERATE MULTI-LINGUAL CONTENT</span>
            </button>
          </div>
        </div>

        {/* Right 7 Cols: Output Displays */}
        <div className="lg:col-span-7 space-y-4">
          
          {/* Bengali Output Card */}
          <div className="saas-card p-5 rounded-3xl space-y-2 border border-slate-200">
            <div className="flex justify-between items-center border-b border-slate-100 pb-2">
              <span className="text-xs font-bold text-indigo-600 uppercase flex items-center space-x-1">
                <Languages className="w-4 h-4" />
                <span>BENGALI ANNOUNCEMENT (বাংলা)</span>
              </span>
              <button
                onClick={() => handleCopy(generatedOutput.bengali)}
                className="text-[11px] font-semibold text-slate-500 hover:text-indigo-600 flex items-center space-x-1"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>Copy</span>
              </button>
            </div>
            <p className="text-sm font-sans leading-relaxed text-slate-800 p-2 bg-slate-50 rounded-xl">{generatedOutput.bengali}</p>
          </div>

          {/* English Output Card */}
          <div className="saas-card p-5 rounded-3xl space-y-2 border border-slate-200">
            <div className="flex justify-between items-center border-b border-slate-100 pb-2">
              <span className="text-xs font-bold text-slate-700 uppercase flex items-center space-x-1">
                <FileText className="w-4 h-4 text-slate-500" />
                <span>ENGLISH ANNOUNCEMENT</span>
              </span>
              <button
                onClick={() => handleCopy(generatedOutput.english)}
                className="text-[11px] font-semibold text-slate-500 hover:text-indigo-600 flex items-center space-x-1"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>Copy</span>
              </button>
            </div>
            <p className="text-xs font-sans leading-relaxed text-slate-800 p-2 bg-slate-50 rounded-xl">{generatedOutput.english}</p>
          </div>

          {/* WhatsApp Version Card */}
          <div className="saas-card p-5 rounded-3xl space-y-2 border border-slate-200">
            <div className="flex justify-between items-center border-b border-slate-100 pb-2">
              <span className="text-xs font-bold text-emerald-600 uppercase flex items-center space-x-1">
                <Send className="w-4 h-4" />
                <span>WHATSAPP BROADCAST FORMAT</span>
              </span>
              <button
                onClick={() => handleCopy(generatedOutput.whatsapp)}
                className="text-[11px] font-semibold text-slate-500 hover:text-emerald-600 flex items-center space-x-1"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>Copy</span>
              </button>
            </div>
            <pre className="text-xs font-mono leading-relaxed text-slate-800 p-3 bg-emerald-50/50 rounded-xl whitespace-pre-wrap">{generatedOutput.whatsapp}</pre>
          </div>

        </div>

      </div>

    </div>
  );
};
