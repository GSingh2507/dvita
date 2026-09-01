import React, { createContext, useContext, useState } from 'react';
import {
  INITIAL_PUJA_BOT_COMMITTEES,
  INITIAL_FAQS,
  INITIAL_EVENTS_BOT,
  INITIAL_UNANSWERED_QUESTIONS,
  BOT_PACKAGES
} from '../data/initialData';

const PujaConnectContext = createContext();

export const PujaConnectProvider = ({ children }) => {
  // Active Role & View
  const [activeRole, setActiveRole] = useState('committee_admin'); // 'committee_admin' | 'super_admin' | 'public'
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedCommitteeId, setSelectedCommitteeId] = useState('puj-001');

  // Master Data Collections
  const [committees, setCommittees] = useState(INITIAL_PUJA_BOT_COMMITTEES);
  const [faqs, setFaqs] = useState(INITIAL_FAQS);
  const [events, setEvents] = useState(INITIAL_EVENTS_BOT);
  const [unansweredQuestions, setUnansweredQuestions] = useState(INITIAL_UNANSWERED_QUESTIONS);
  const [packages, setPackages] = useState(BOT_PACKAGES);

  const selectedCommittee = committees.find(c => c.id === selectedCommitteeId || c.slug === selectedCommitteeId) || committees[0];

  // Role Switcher
  const loginAsRole = (roleKey) => {
    setActiveRole(roleKey);
    if (roleKey === 'super_admin') setActiveTab('super_admin_dashboard');
    else if (roleKey === 'committee_admin') setActiveTab('dashboard');
    else if (roleKey === 'public') setActiveTab('public_chatbot');
  };

  const setTabHandler = (tab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // CRUD Operations for Committee Profile
  const updatePujaProfile = (updated) => {
    setCommittees(prev => prev.map(c => c.id === selectedCommittee.id ? { ...c, ...updated } : c));
  };

  // CRUD Operations for Schedule & Events
  const addEvent = (newEvt) => {
    const created = {
      id: `evt-${Date.now().toString().slice(-3)}`,
      committeeId: selectedCommittee.id,
      ...newEvt
    };
    setEvents(prev => [created, ...prev]);
  };

  const updateEvent = (id, updated) => {
    setEvents(prev => prev.map(e => e.id === id ? { ...e, ...updated } : e));
  };

  const deleteEvent = (id) => {
    setEvents(prev => prev.filter(e => e.id !== id));
  };

  // CRUD Operations for FAQs
  const addFaq = (newFaq) => {
    const created = {
      id: `faq-${Date.now().toString().slice(-3)}`,
      committeeId: selectedCommittee.id,
      ...newFaq
    };
    setFaqs(prev => [created, ...prev]);
  };

  const updateFaq = (id, updated) => {
    setFaqs(prev => prev.map(f => f.id === id ? { ...f, ...updated } : f));
  };

  const deleteFaq = (id) => {
    setFaqs(prev => prev.filter(f => f.id !== id));
  };

  // Unanswered Question Trainer (1-Click Add to FAQ)
  const resolveUnansweredQuestion = (id, answerText, category = "Other") => {
    const item = unansweredQuestions.find(u => u.id === id);
    if (item) {
      addFaq({
        question: item.question,
        answer: answerText,
        category
      });
      setUnansweredQuestions(prev => prev.filter(u => u.id !== id));
    }
  };

  // BOT KNOWLEDGE MATCHING ENGINE (Bengali + English NLP)
  const answerBotQuestion = (questionText, targetCommitteeId = selectedCommittee.id) => {
    const comm = committees.find(c => c.id === targetCommitteeId || c.slug === targetCommitteeId) || selectedCommittee;
    const qLower = questionText.toLowerCase().trim();

    // 1. Check Exact FAQ Matches
    const commFaqs = faqs.filter(f => f.committeeId === comm.id);
    for (const faq of commFaqs) {
      if (qLower.includes(faq.question.toLowerCase().trim()) || faq.question.toLowerCase().includes(qLower)) {
        return {
          found: true,
          text: faq.answer,
          source: "FAQ"
        };
      }
    }

    // 2. Anjali Keywords (Bengali: অঞ্জলি, সময় | English: anjali, timing, time)
    if (qLower.includes('anjali') || qLower.includes('অঞ্জলি')) {
      return {
        found: true,
        text: `🙏 *${comm.name} — অঞ্জলি সূচি*:\n📅 তারিখ: ${comm.anjaliInfo.date}\n⏰ সময়: ${comm.anjaliInfo.time}\nℹ️ নির্দেশিকা: ${comm.anjaliInfo.instructions}`,
        source: "Anjali Info"
      };
    }

    // 3. Bhog Keywords (Bengali: ভোগ, খাবার | English: bhog, food, coupon)
    if (qLower.includes('bhog') || qLower.includes('ভোগ') || qLower.includes('coupon')) {
      return {
        found: true,
        text: `🍱 *${comm.name} — ভোগ সূচি*:\n📅 তারিখ: ${comm.bhogInfo.date}\n⏰ সময়: ${comm.bhogInfo.startTime} - ${comm.bhogInfo.endTime}\n📍 স্থান: ${comm.bhogInfo.location}\n🎟️ কুপন প্রয়োজন: ${comm.bhogInfo.registrationRequired ? 'হ্যাঁ (কুপন সংগৃহীত রাখুন)' : 'না (সবার জন্য উন্মুক্ত)'}\nℹ️ নির্দেশিকা: ${comm.bhogInfo.instructions}`,
        source: "Bhog Info"
      };
    }

    // 4. Schedule / Events Keywords (Bengali: অনুষ্ঠান, নাচ, আরতি, আজ, কাল | English: event, program, schedule, today, tomorrow, dance)
    if (qLower.includes('event') || qLower.includes('program') || qLower.includes('schedule') || qLower.includes('অনুষ্ঠান') || qLower.includes('আরতি') || qLower.includes('নাচ')) {
      const commEvts = events.filter(e => e.committeeId === comm.id);
      if (commEvts.length > 0) {
        const eventList = commEvts.map(e => `• *${e.eventName}* (${e.date} @ ${e.startTime}) — ${e.venue}`).join('\n');
        return {
          found: true,
          text: `🎭 *${comm.name} — সাংস্কৃতিক অনুষ্ঠান সূচি*:\n\n${eventList}`,
          source: "Schedule"
        };
      }
    }

    // 5. Parking Keywords (Bengali: পার্কিং, গাড়ি | English: park, parking, car, bike)
    if (qLower.includes('park') || qLower.includes('গাড়ি') || qLower.includes('পার্কিং')) {
      return {
        found: true,
        text: `🚗 *${comm.name} — পার্কিং তথ্য*:\n${comm.parkingInfo.available ? '🟢 পার্কিং সুবিধা উপলব্ধ' : '🔴 পার্কিং সীমিত'}\n📍 স্থান: ${comm.parkingInfo.location}\n🗺️ Google Maps: ${comm.parkingInfo.mapsLink}\nℹ️ নির্দেশিকা: ${comm.parkingInfo.instructions}`,
        source: "Parking Info"
      };
    }

    // 6. Location / Address Keywords (Bengali: কোথায়, ঠিকানা | English: location, where, address, map)
    if (qLower.includes('where') || qLower.includes('location') || qLower.includes('address') || qLower.includes('কোথায়') || qLower.includes('ঠিকানা')) {
      return {
        found: true,
        text: `📍 *${comm.name} — অবস্থান*:\nঠিকানা: ${comm.address}\nএলাকা: ${comm.area}, দুর্গাপুর\n🗺️ Google Maps: ${comm.mapsLink}`,
        source: "Location Info"
      };
    }

    // 7. Contact / Emergency Keywords (Bengali: ফোন, হেল্প, পুলিশ, অ্যাম্বুলেন্স | English: contact, phone, police, help, emergency)
    if (qLower.includes('contact') || qLower.includes('phone') || qLower.includes('police') || qLower.includes('help') || qLower.includes('emergency') || qLower.includes('ফোন') || qLower.includes('পুলিশ') || qLower.includes('অ্যাম্বুলেন্স')) {
      return {
        found: true,
        text: `📞 *জরুরি ও হেল্প ডেস্ক নম্বর (Verified)*:\n• হেল্প ডেস্ক: ${comm.emergencyContacts.helpDesk}\n• সম্পাদক (${comm.emergencyContacts.secretary})\n• পুলিশ: ${comm.emergencyContacts.policeContact}\n• অ্যাম্বুলেন্স: ${comm.emergencyContacts.ambulanceContact}\n• ফায়ার সার্ভিস: ${comm.emergencyContacts.fireContact}`,
        source: "Emergency Contacts"
      };
    }

    // 8. UNANSWERED FALLBACK (No hallucination, log to queue)
    setUnansweredQuestions(prev => {
      const existing = prev.find(u => u.question.toLowerCase().trim() === qLower && u.committeeId === comm.id);
      if (existing) {
        return prev.map(u => u.id === existing.id ? { ...u, count: u.count + 1 } : u);
      }
      return [{
        id: `un-${Date.now().toString().slice(-3)}`,
        committeeId: comm.id,
        question: questionText,
        askedDate: "Today",
        count: 1,
        status: "Unanswered"
      }, ...prev];
    });

    const isBengali = /[\u0980-\u09FF]/.test(questionText);
    const fallbackMsg = isBengali
      ? `দুঃখিত, এই তথ্যটি এখন আমার কাছে নেই। আরও সাহায্যের জন্য পুজো কমিটির হেল্প ডেস্কে যোগাযোগ করুন (${comm.phone})।`
      : `Sorry, I don't have that information right now. Please contact the Puja Committee Help Desk for assistance (${comm.phone}).`;

    return {
      found: false,
      text: fallbackMsg,
      source: "Fallback"
    };
  };

  return (
    <PujaConnectContext.Provider value={{
      activeRole,
      loginAsRole,
      activeTab,
      setActiveTab: setTabHandler,
      committees,
      selectedCommitteeId,
      setSelectedCommitteeId,
      selectedCommittee,
      faqs,
      events,
      unansweredQuestions,
      packages,
      updatePujaProfile,
      addEvent,
      updateEvent,
      deleteEvent,
      addFaq,
      updateFaq,
      deleteFaq,
      resolveUnansweredQuestion,
      answerBotQuestion
    }}>
      {children}
    </PujaConnectContext.Provider>
  );
};

export const usePujaConnect = () => useContext(PujaConnectContext);
