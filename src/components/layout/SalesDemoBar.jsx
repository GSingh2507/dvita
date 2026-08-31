import React from 'react';
import { usePujaConnect } from '../../context/PujaConnectContext';
import { Play, ChevronRight, X, Sparkles, CheckCircle2 } from 'lucide-react';

export const SalesDemoBar = () => {
  const {
    salesDemoStep,
    setSalesDemoStep,
    isDemoBarVisible,
    setIsDemoBarVisible,
    setActiveTab,
    setSelectedCommitteeId,
    loginAsRole
  } = usePujaConnect();

  if (!isDemoBarVisible) return null;

  const demoSteps = [
    {
      step: 1,
      title: "1. Open Super Admin Dashboard",
      desc: "Show 30 committees, 87 businesses & ₹48.5L sponsorship pipeline",
      action: () => { loginAsRole('super_admin'); setActiveTab('dashboard'); }
    },
    {
      step: 2,
      title: "2. Open City Centre Sarbojanin Puja",
      desc: "View top performing committee profile",
      action: () => { setSelectedCommitteeId('puj-001'); setActiveTab('committee_detail'); }
    },
    {
      step: 3,
      title: "3. Show Sponsor Inventory",
      desc: "Main Gate ₹50k, Stage ₹25k, Digital ₹10k opportunities",
      action: () => { setActiveTab('sponsorship'); }
    },
    {
      step: 4,
      title: "4. Open Business Marketplace",
      desc: "Browse 87 Durgapur businesses (ABC Jewellery)",
      action: () => { setActiveTab('marketplace'); }
    },
    {
      step: 5,
      title: "5. Click Sponsor Opportunity",
      desc: "Enquire for City Centre Main Gate sponsorship",
      action: () => { setActiveTab('marketplace'); }
    },
    {
      step: 6,
      title: "6. Submit Sponsor Enquiry",
      desc: "Generate new lead instantly",
      action: () => { setActiveTab('sponsorship'); }
    },
    {
      step: 7,
      title: "7. Show New Sponsor Lead",
      desc: "Kanban pipeline updates with new lead",
      action: () => { setActiveTab('sponsorship'); }
    },
    {
      step: 8,
      title: "8. Open WhatsApp Analytics",
      desc: "Inspect visitor conversations & engagement",
      action: () => { setActiveTab('whatsapp'); }
    },
    {
      step: 9,
      title: "9. Open Sponsor Report",
      desc: "Generate measurable PDF ROI report for ABC Jewellery",
      action: () => { setActiveTab('reports'); }
    },
    {
      step: 10,
      title: "10. Return to GrowGlobal Revenue",
      desc: "Show platform commission & revenue contribution",
      action: () => { loginAsRole('super_admin'); setActiveTab('revenue'); }
    }
  ];

  const currentStep = demoSteps[salesDemoStep - 1];

  const handleStepClick = (s) => {
    setSalesDemoStep(s.step);
    s.action();
  };

  const handleNextStep = () => {
    const next = salesDemoStep < 10 ? salesDemoStep + 1 : 1;
    setSalesDemoStep(next);
    demoSteps[next - 1].action();
  };

  return (
    <div className="bg-[#0F172A] text-white py-2 px-4 border-b border-indigo-900 flex items-center justify-between text-xs font-sans shadow-md relative z-20">
      
      <div className="flex items-center space-x-3 overflow-x-auto pr-2">
        <div className="flex items-center space-x-1.5 shrink-0 px-2 py-0.5 rounded bg-indigo-600 font-bold uppercase text-[10px] tracking-wider text-white">
          <Sparkles className="w-3 h-3 text-amber-300 animate-pulse" />
          <span>5-MIN SALES DEMO WIZARD</span>
        </div>

        <div className="flex items-center space-x-2">
          {demoSteps.map(s => (
            <button
              key={s.step}
              onClick={() => handleStepClick(s)}
              className={`px-2.5 py-1 rounded-full text-[10px] font-bold whitespace-nowrap transition ${
                salesDemoStep === s.step
                  ? 'bg-amber-400 text-slate-950 font-black shadow-md'
                  : salesDemoStep > s.step
                  ? 'bg-indigo-900 text-indigo-200'
                  : 'bg-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              Step {s.step}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center space-x-3 shrink-0 pl-2">
        <button
          onClick={handleNextStep}
          className="px-3.5 py-1 rounded-full bg-gradient-to-r from-indigo-500 to-rose-500 text-white font-bold text-[11px] hover:opacity-90 transition flex items-center space-x-1 shadow"
        >
          <span>EXECUTE STEP {salesDemoStep} →</span>
        </button>

        <button
          onClick={() => setIsDemoBarVisible(false)}
          className="text-slate-400 hover:text-white p-1"
          title="Hide Sales Wizard"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
};
