import React, { useState, useCallback, useEffect, createContext, useContext } from 'react';
import { SubscriptionStatus, type View, type Test } from './types';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import ChatView from './components/ChatView';
import TestsView from './components/TestsView';
import DoctorsView from './components/DoctorsView';
import PricingView from './components/PricingView';
import AdModal from './components/AdModal';
import { FREE_TIER_LIMIT } from './constants';

const DEFAULT_CHAT_PROMPT = "You are MindWell AI, a compassionate and supportive mental health assistant. Your goal is to provide a safe space for users to express their feelings, offer emotional support, and share evidence-based self-care techniques. Do not provide medical advice or diagnosis. Be empathetic, patient, and encouraging. Start by warmly greeting the user and asking how they are feeling today.";

interface AppContextType {
  subscription: SubscriptionStatus;
  setSubscription: (status: SubscriptionStatus) => void;
  dailyMessages: number;
  incrementMessageCount: () => void;
  showAd: () => void;
  isMuted: boolean;
  toggleMute: () => void;
}

const AppContext = createContext<AppContextType | null>(null);

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
};


const App: React.FC = () => {
  const [activeView, setActiveView] = useState<View>('dashboard');
  const [chatSystemPrompt, setChatSystemPrompt] = useState<string>(DEFAULT_CHAT_PROMPT);
  const [chatKey, setChatKey] = useState<number>(0);
  
  const [subscription, setSubscriptionState] = useState<SubscriptionStatus>(() => {
    return (localStorage.getItem('subscriptionStatus') as SubscriptionStatus) || SubscriptionStatus.TRIAL;
  });
  const [dailyMessages, setDailyMessages] = useState<number>(() => {
    const today = new Date().toISOString().split('T')[0];
    const stored = localStorage.getItem('dailyMessages');
    if (stored) {
      const { date, count } = JSON.parse(stored);
      return date === today ? count : 0;
    }
    return 0;
  });
  const [isAdVisible, setIsAdVisible] = useState(false);
  const [isMuted, setIsMuted] = useState(true); // Start muted by default

  const setSubscription = (status: SubscriptionStatus) => {
    setSubscriptionState(status);
    localStorage.setItem('subscriptionStatus', status);
  };

  const incrementMessageCount = () => {
    const newCount = dailyMessages + 1;
    const today = new Date().toISOString().split('T')[0];
    localStorage.setItem('dailyMessages', JSON.stringify({ date: today, count: newCount }));
    setDailyMessages(newCount);
  };
  
  const handleShowAd = () => {
     if (subscription !== SubscriptionStatus.PREMIUM) {
        setIsAdVisible(true);
     }
  };
  
  const toggleMute = () => {
    setIsMuted(prev => !prev);
  };

  const handleStartTest = useCallback((test: Test) => {
    setChatSystemPrompt(test.systemPrompt);
    setChatKey(prev => prev + 1); // Remount ChatView with new prompt
    setActiveView('chat');
  }, []);
  
  const handleStartGeneralChat = useCallback(() => {
    setChatSystemPrompt(DEFAULT_CHAT_PROMPT);
    setChatKey(prev => prev + 1); // Remount ChatView
    setActiveView('chat');
  }, []);

  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard onStartChat={handleStartGeneralChat} />;
      case 'chat':
        return <ChatView key={chatKey} systemPrompt={chatSystemPrompt} />;
      case 'tests':
        return <TestsView onStartTest={handleStartTest} />;
      case 'doctors':
        return <DoctorsView />;
      case 'pricing':
        return <PricingView />;
      default:
        return <Dashboard onStartChat={handleStartGeneralChat} />;
    }
  };

  return (
    <AppContext.Provider value={{ subscription, setSubscription, dailyMessages, incrementMessageCount, showAd: handleShowAd, isMuted, toggleMute }}>
      <div className="min-h-screen flex flex-col font-sans bg-slate-50 text-dark">
        <Header activeView={activeView} setActiveView={setActiveView} />
        <main className="flex-grow container mx-auto p-4 md:p-8">
          {renderView()}
        </main>
        {isAdVisible && <AdModal onClose={() => setIsAdVisible(false)} />}
      </div>
    </AppContext.Provider>
  );
};

export default App;
