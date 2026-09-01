import React from 'react';
import { PujaConnectProvider, usePujaConnect } from './context/PujaConnectContext';
import { Header } from './components/layout/Header';
import { Sidebar } from './components/layout/Sidebar';
import { LoginPage } from './components/auth/LoginPage';
import { PujaBotDashboard } from './components/pujabot/PujaBotDashboard';
import { PujaProfileManager } from './components/pujabot/PujaProfileManager';
import { PujaScheduleManager } from './components/pujabot/PujaScheduleManager';
import { AnjaliBhogManager } from './components/pujabot/AnjaliBhogManager';
import { FaqManager } from './components/pujabot/FaqManager';
import { ParkingEmergencyManager } from './components/pujabot/ParkingEmergencyManager';
import { UnansweredQuestionsQueue } from './components/pujabot/UnansweredQuestionsQueue';
import { PujaBotAnalytics } from './components/pujabot/PujaBotAnalytics';
import { PujaBotQrManager } from './components/pujabot/PujaBotQrManager';
import { SuperAdminBotView } from './components/pujabot/SuperAdminBotView';
import { PublicChatbotPage } from './components/public/PublicChatbotPage';

const MainLayout = () => {
  const { activeTab, activeRole } = usePujaConnect();

  if (activeTab === 'login') {
    return <LoginPage />;
  }

  if (activeTab === 'public_chatbot' || activeRole === 'public') {
    return <PublicChatbotPage />;
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] flex flex-col font-sans selection:bg-[#4F46E5] selection:text-white">
      {/* Top Header */}
      <Header />

      {/* Main Workspace Stage with Sidebar */}
      <div className="flex-1 flex max-w-[1600px] w-full mx-auto">
        <Sidebar />
        
        <main className="flex-1 min-w-0 pb-16">
          {/* Committee Admin Views */}
          {activeTab === 'dashboard' && <PujaBotDashboard />}
          {activeTab === 'profile' && <PujaProfileManager />}
          {activeTab === 'schedule' && <PujaScheduleManager />}
          {(activeTab === 'anjali' || activeTab === 'bhog') && <AnjaliBhogManager />}
          {activeTab === 'faqs' && <FaqManager />}
          {activeTab === 'parking_emergency' && <ParkingEmergencyManager />}
          {activeTab === 'chatbot_simulator' && <PublicChatbotPage />}
          {activeTab === 'analytics' && <PujaBotAnalytics />}
          {activeTab === 'unanswered' && <UnansweredQuestionsQueue />}
          {activeTab === 'qr_code' && <PujaBotQrManager />}
          {activeTab === 'settings' && <PujaProfileManager />}

          {/* Super Admin Views */}
          {activeTab === 'super_admin_dashboard' && <SuperAdminBotView />}
          {activeTab === 'super_admin_committees' && <SuperAdminBotView />}
          {activeTab === 'super_admin_chatbots' && <SuperAdminBotView />}
          {activeTab === 'super_admin_analytics' && <PujaBotAnalytics />}
          {activeTab === 'super_admin_unanswered' && <UnansweredQuestionsQueue />}
          {activeTab === 'super_admin_packages' && <SuperAdminBotView />}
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
