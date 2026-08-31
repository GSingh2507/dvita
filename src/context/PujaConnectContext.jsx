import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  INITIAL_COMMITTEES,
  INITIAL_BUSINESSES,
  INITIAL_SPONSOR_LEADS,
  INITIAL_SPONSOR_INVENTORY,
  INITIAL_EVENTS,
  INITIAL_SALES_LEADS,
  MONTHLY_REVENUE_CHART
} from '../data/initialData';

const PujaConnectContext = createContext();

export const PujaConnectProvider = ({ children }) => {
  // Current active role: 'super_admin' | 'committee_admin' | 'business_user' | 'public'
  const [activeRole, setActiveRole] = useState('super_admin');
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedCommitteeId, setSelectedCommitteeId] = useState('puj-001');

  // Master Data Collections
  const [committees, setCommittees] = useState(INITIAL_COMMITTEES);
  const [businesses, setBusinesses] = useState(INITIAL_BUSINESSES);
  const [sponsorLeads, setSponsorLeads] = useState(INITIAL_SPONSOR_LEADS);
  const [sponsorInventory, setSponsorInventory] = useState(INITIAL_SPONSOR_INVENTORY);
  const [events, setEvents] = useState(INITIAL_EVENTS);
  const [salesLeads, setSalesLeads] = useState(INITIAL_SALES_LEADS);

  // Active Modals & Action Centre State
  const [activeModal, setActiveModal] = useState(null);
  const [actionCentreFilter, setActionCentreFilter] = useState(null);

  // 5-Minute Guided Sales Demo Scenario Step
  const [salesDemoStep, setSalesDemoStep] = useState(1);
  const [isDemoBarVisible, setIsDemoBarVisible] = useState(true);

  // User Accounts Map
  const DEMO_USERS = {
    super_admin: {
      name: "GrowGlobal HQ Team",
      email: "admin@growglobal.demo",
      roleName: "Super Admin (GrowGlobal Team)",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"
    },
    committee_admin: {
      name: "Amitava Banerjee",
      email: "committee@growglobal.demo",
      committeeName: "City Centre Sarbojanin Durga Puja",
      roleName: "Committee Admin",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80"
    },
    business_user: {
      name: "Rajesh Agrawal",
      email: "business@growglobal.demo",
      businessName: "ABC Jewellery Durgapur",
      roleName: "Business Partner",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80"
    },
    public: {
      name: "Visitor / Guest",
      email: "visitor@durgapur.in",
      roleName: "Public Visitor",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80"
    }
  };

  const currentUser = DEMO_USERS[activeRole];

  // Dynamic Calculated KPI Metrics
  const metrics = {
    totalCommittees: 30, // Scaled platform total
    activeCommittees: committees.filter(c => c.status === 'Active').length + 9, // 24 Active
    totalBusinesses: 87, // Scaled market total
    totalSponsorLeads: sponsorLeads.length + 336, // 342 total leads
    totalSponsorshipValue: 4850000, // ₹48.5 Lakhs
    totalGrowGlobalRevenue: 860000, // ₹8.6 Lakhs
    whatsappUsers: 42850,
    qrScans: 76420
  };

  // Action Centre Counts
  const actionCentre = {
    newSponsorLeads: sponsorLeads.filter(l => l.stage === 'NEW').length + 11, // 12
    followupsDue: sponsorLeads.filter(l => l.nextFollowup.includes('Today')).length + 4, // 5
    campaignsEnding: 3,
    committeesIncomplete: committees.filter(c => c.status === 'Pending').length + 6, // 8
    availableInventoryValue: 240000, // ₹2.4L
    whatsappConversationsToday: 4820
  };

  // Switch Role
  const loginAsRole = (roleKey) => {
    setActiveRole(roleKey);
    if (roleKey === 'super_admin') setActiveTab('dashboard');
    else if (roleKey === 'committee_admin') setActiveTab('committee_detail');
    else if (roleKey === 'business_user') fontTabHandler('marketplace');
    else if (roleKey === 'public') setActiveTab('public_landing');
  };

  const fontTabHandler = (tab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Committee CRUD
  const addCommittee = (newComm) => {
    const created = {
      id: `puj-${Date.now().toString().slice(-3)}`,
      sponsorsCount: 0,
      sponsorValue: 0,
      whatsappUsers: 0,
      qrScans: 0,
      status: "Active",
      ...newComm
    };
    setCommittees(prev => [created, ...prev]);
    setActiveModal(null);
  };

  const updateCommittee = (id, updated) => {
    setCommittees(prev => prev.map(c => c.id === id ? { ...c, ...updated } : c));
  };

  const deleteCommittee = (id) => {
    setCommittees(prev => prev.filter(c => c.id !== id));
  };

  // Sponsor Lead CRUD
  const addSponsorLead = (newLead) => {
    const created = {
      id: `ld-${Date.now().toString().slice(-3)}`,
      createdDate: new Date().toISOString().substring(0, 10),
      stage: "NEW",
      nextFollowup: "Today, 5:00 PM",
      ...newLead
    };
    setSponsorLeads(prev => [created, ...prev]);
  };

  const updateSponsorLeadStage = (leadId, newStage) => {
    setSponsorLeads(prev => prev.map(l => l.id === leadId ? { ...l, stage: newStage } : l));
  };

  // Event CRUD
  const addEvent = (newEvt) => {
    const created = {
      id: `evt-${Date.now().toString().slice(-3)}`,
      status: "Upcoming",
      ...newEvt
    };
    setEvents(prev => [created, ...prev]);
  };

  const deleteEvent = (id) => {
    setEvents(prev => prev.filter(e => e.id !== id));
  };

  // Demo Controls
  const resetDemoData = () => {
    setCommittees(INITIAL_COMMITTEES);
    setBusinesses(INITIAL_BUSINESSES);
    setSponsorLeads(INITIAL_SPONSOR_LEADS);
    setSponsorInventory(INITIAL_SPONSOR_INVENTORY);
    setEvents(INITIAL_EVENTS);
    setSalesLeads(INITIAL_SALES_LEADS);
    setSalesDemoStep(1);
  };

  const loadDemoData = () => {
    resetDemoData();
  };

  const selectedCommittee = committees.find(c => c.id === selectedCommitteeId) || committees[0];

  return (
    <PujaConnectContext.Provider value={{
      activeRole,
      setActiveRole,
      loginAsRole,
      currentUser,
      DEMO_USERS,
      activeTab,
      setActiveTab: fontTabHandler,
      committees,
      businesses,
      sponsorLeads,
      sponsorInventory,
      events,
      salesLeads,
      monthlyRevenueData: MONTHLY_REVENUE_CHART,
      metrics,
      actionCentre,
      selectedCommitteeId,
      setSelectedCommitteeId,
      selectedCommittee,
      activeModal,
      setActiveModal,
      actionCentreFilter,
      setActionCentreFilter,
      salesDemoStep,
      setSalesDemoStep,
      isDemoBarVisible,
      setIsDemoBarVisible,
      addCommittee,
      updateCommittee,
      deleteCommittee,
      addSponsorLead,
      updateSponsorLeadStage,
      addEvent,
      deleteEvent,
      resetDemoData,
      loadDemoData
    }}>
      {children}
    </PujaConnectContext.Provider>
  );
};

export const usePujaConnect = () => useContext(PujaConnectContext);
