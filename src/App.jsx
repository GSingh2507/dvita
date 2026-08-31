import React from 'react';
import { PujaConnectProvider, usePujaConnect } from './context/PujaConnectContext';
import { Header } from './components/layout/Header';
import { Sidebar } from './components/layout/Sidebar';
import { SalesDemoBar } from './components/layout/SalesDemoBar';
import { LoginPage } from './components/auth/LoginPage';
import { SuperAdminDashboard } from './components/dashboard/SuperAdminDashboard';
import { RevenueDashboard } from './components/dashboard/RevenueDashboard';
import { CommitteeList } from './components/committees/CommitteeList';
import { CommitteeDetailView } from './components/committees/CommitteeDetailView';
import { SponsorPipeline } from './components/sponsorship/SponsorPipeline';
import { BusinessMarketplace } from './components/marketplace/BusinessMarketplace';
import { WhatsAppChatbot } from './components/whatsapp/WhatsAppChatbot';
import { EventManager } from './components/events/EventManager';
import { QrCampaignManager } from './components/qr/QrCampaignManager';
import { AiAssistant } from './components/ai/AiAssistant';
import { ReportsGenerator } from './components/reports/ReportsGenerator';
import { SalesCrm } from './components/reports/SalesCrm';
import { SettingsView } from './components/settings/SettingsView';
import { LandingPage } from './components/public/LandingPage';
import { PublicPujaPage } from './components/public/PublicPujaPage';

const MainLayout = () => {
  const { activeTab, activeRole } = usePujaConnect();

  if (activeTab === 'login') {
    return <LoginPage />;
  }

  if (activeTab === 'public_landing') {
    return <LandingPage />;
  }

  if (activeTab === 'public_puja' || activeRole === 'public') {
    return <PublicPujaPage />;
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] flex flex-col font-sans selection:bg-[#4F46E5] selection:text-white">
      {/* 5-Minute Guided Sales Demo Bar */}
      <SalesDemoBar />

      {/* Top Header */}
      <Header />

      {/* Main Workspace Stage with Sidebar */}
      <div className="flex-1 flex max-w-[1600px] w-full mx-auto">
        <Sidebar />
        
        <main className="flex-1 min-w-0 pb-16">
          {activeTab === 'dashboard' && <SuperAdminDashboard />}
          {activeTab === 'revenue' && <RevenueDashboard />}
          {activeTab === 'committees' && <CommitteeList />}
          {activeTab === 'committee_detail' && <CommitteeDetailView />}
          {activeTab === 'sponsorship' && <SponsorPipeline />}
          {activeTab === 'marketplace' && <BusinessMarketplace />}
          {activeTab === 'whatsapp' && <WhatsAppChatbot />}
          {activeTab === 'events' && <EventManager />}
          {activeTab === 'qr_campaigns' && <QrCampaignManager />}
          {activeTab === 'ai_assistant' && <AiAssistant />}
          {activeTab === 'reports' && <ReportsGenerator />}
          {activeTab === 'sales_crm' && <SalesCrm />}
          {activeTab === 'notifications' && <SuperAdminDashboard />}
          {activeTab === 'settings' && <SettingsView />}
        </main>
      </div>
    </div>
  );
};

export default function App() {
  return (
    <PujaConnectProvider>
      <MainLayout />
    </PujaConnectProvider>
  );
}
