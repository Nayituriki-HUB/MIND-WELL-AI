import React from 'react';
import type { View } from '../types';
import { BotIcon, HomeIcon, ChatBubbleIcon, ClipboardListIcon, UsersIcon, StarIcon, SpeakerOnIcon, SpeakerOffIcon } from './icons';
import { useApp } from '../App';
import { playSound } from '../services/audioService';
import { SOUNDS } from '../constants';

interface HeaderProps {
  activeView: View;
  setActiveView: (view: View) => void;
}

const NavItem: React.FC<{
  label: string;
  icon: React.ReactNode;
  isActive: boolean;
  onClick: () => void;
}> = ({ label, icon, isActive, onClick }) => {
  const { isMuted } = useApp();

  const handleClick = () => {
    playSound(SOUNDS.CLICK, isMuted);
    onClick();
  };

  return (
    <button
      onClick={handleClick}
      className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
        isActive
          ? 'bg-primary text-white'
          : 'text-gray-600 hover:bg-slate-200 hover:text-dark'
      }`}
    >
      {icon}
      <span>{label}</span>
    </button>
  );
};

const Header: React.FC<HeaderProps> = ({ activeView, setActiveView }) => {
  const { isMuted, toggleMute } = useApp();
  const navItems: { view: View; label: string; icon: React.ReactNode }[] = [
    { view: 'dashboard', label: 'Dashboard', icon: <HomeIcon className="w-5 h-5" /> },
    { view: 'chat', label: 'AI Chat', icon: <ChatBubbleIcon className="w-5 h-5" /> },
    { view: 'tests', label: 'Tests', icon: <ClipboardListIcon className="w-5 h-5" /> },
    { view: 'doctors', label: 'Doctors', icon: <UsersIcon className="w-5 h-5" /> },
    { view: 'pricing', label: 'Premium', icon: <StarIcon className="w-5 h-5" /> },
  ];
  
  const handleSetActiveView = (view: View) => {
    playSound(SOUNDS.CLICK, isMuted);
    setActiveView(view);
  }

  return (
    <header className="bg-white/80 backdrop-blur-md shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <BotIcon className="w-8 h-8 text-primary" />
            <h1 className="ml-2 text-xl font-bold text-dark">MindWell AI</h1>
          </div>
          <div className="flex items-center">
            <nav className="hidden md:flex items-center space-x-2">
              {navItems.map((item) => (
                <NavItem
                  key={item.view}
                  label={item.label}
                  icon={item.icon}
                  isActive={activeView === item.view}
                  onClick={() => setActiveView(item.view)}
                />
              ))}
            </nav>
            <button
              onClick={toggleMute}
              className="ml-4 p-2 rounded-full hover:bg-slate-200 text-gray-600"
              aria-label={isMuted ? 'Unmute sounds' : 'Mute sounds'}
            >
              {isMuted ? <SpeakerOffIcon className="w-6 h-6" /> : <SpeakerOnIcon className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>
      {/* Mobile Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white shadow-t-lg border-t border-slate-200 flex justify-around p-2">
         {navItems.map((item) => (
              <button
                key={item.view}
                onClick={() => handleSetActiveView(item.view)}
                className={`flex flex-col items-center w-1/5 text-xs font-medium transition-colors duration-200 ${
                    activeView === item.view
                    ? 'text-primary'
                    : 'text-gray-500'
                }`}
              >
                {item.icon}
                <span className="mt-1">{item.label}</span>
              </button>
            ))}
      </nav>
    </header>
  );
};

export default Header;
