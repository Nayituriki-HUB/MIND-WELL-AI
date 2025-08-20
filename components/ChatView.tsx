import React, { useState, useEffect, useRef, useCallback } from 'react';
import type { Message } from '../types';
import { MessageSender, SubscriptionStatus } from '../types';
import { createChatSession } from '../services/geminiService';
import type { Chat } from '@google/genai';
import { BotIcon, UserIcon, SendIcon, DownloadIcon } from './icons';
import { FREE_TIER_LIMIT, SOUNDS } from '../constants';
import { useApp } from '../App';
import { playSound } from '../services/audioService';


const ChatMessage: React.FC<{ message: Message }> = ({ message }) => {
    const isBot = message.sender === MessageSender.BOT;
    return (
        <div className={`flex items-start gap-3 my-4 ${isBot ? '' : 'flex-row-reverse'}`}>
            <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${isBot ? 'bg-primary text-white' : 'bg-secondary text-white'}`}>
                {isBot ? <BotIcon className="w-6 h-6" /> : <UserIcon className="w-6 h-6" />}
            </div>
            <div className={`p-3 rounded-lg max-w-lg ${isBot ? 'bg-white shadow' : 'bg-blue-100'}`}>
                <p className="text-sm text-dark whitespace-pre-wrap">{message.text}</p>
            </div>
        </div>
    );
};

interface ChatViewProps {
  systemPrompt: string;
}

const ChatView: React.FC<ChatViewProps> = ({ systemPrompt }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [chat, setChat] = useState<Chat | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isTestCompleted, setIsTestCompleted] = useState(false);
  const [showPremiumModal, setShowPremiumModal] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  const { subscription, dailyMessages, incrementMessageCount, showAd, isMuted } = useApp();
  const isFreeLimitReached = subscription !== SubscriptionStatus.PREMIUM && dailyMessages >= FREE_TIER_LIMIT;
  const isTestSession = systemPrompt.toLowerCase().includes('administering the');


  useEffect(() => {
    const initChat = () => {
      setIsLoading(true);
      const newChat = createChatSession(systemPrompt);
      setChat(newChat);
      
      const firstMessage: Message = {
        sender: MessageSender.BOT,
        text: "Hello! I'm ready to chat. How can I help you today?",
        timestamp: new Date()
      };
      
      if (isTestSession) {
          firstMessage.text = "Hello! Let's begin the assessment. I'll ask you a series of questions. Please answer them to the best of your ability. Let's start with the first one.";
      }

      setMessages([firstMessage]);
      setIsLoading(false);
      playSound(SOUNDS.RECEIVE, isMuted);
    };
    initChat();
  }, [systemPrompt, isMuted, isTestSession]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = useCallback(async () => {
    if (input.trim() === '' || !chat || isLoading || isFreeLimitReached) return;

    playSound(SOUNDS.SEND, isMuted);
    const userMessage: Message = {
      sender: MessageSender.USER,
      text: input,
      timestamp: new Date(),
    };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);
    
    if(subscription !== SubscriptionStatus.PREMIUM) {
        incrementMessageCount();
        if((dailyMessages + 1) % 3 === 0) {
            showAd();
        }
    }


    try {
      const stream = await chat.sendMessageStream({ message: input });
      let botResponse = '';
      setMessages(prev => [...prev, { sender: MessageSender.BOT, text: '...', timestamp: new Date() }]);

      for await (const chunk of stream) {
        botResponse += chunk.text;
        setMessages(prev => {
          const newMessages = [...prev];
          newMessages[newMessages.length - 1].text = botResponse;
          return newMessages;
        });
      }
      const lowerCaseResponse = botResponse.toLowerCase();
      if (isTestSession && (lowerCaseResponse.includes('score') || lowerCaseResponse.includes('interpretation') || lowerCaseResponse.includes('disclaimer'))) {
          setIsTestCompleted(true);
      }
    } catch (error) {
      console.error('Error sending message:', error);
      const errorMessage: Message = {
        sender: MessageSender.BOT,
        text: "I'm sorry, I encountered an error. Please try again.",
        timestamp: new Date(),
      };
      setMessages(prev => [...prev.slice(0, -1), errorMessage]);
    } finally {
      setIsLoading(false);
      playSound(SOUNDS.RECEIVE, isMuted);
    }
  }, [input, chat, isLoading, isFreeLimitReached, incrementMessageCount, dailyMessages, showAd, subscription, isMuted, isTestSession]);

  const handleDownloadResult = () => {
    playSound(SOUNDS.CLICK, isMuted);
    if (subscription !== SubscriptionStatus.PREMIUM) {
      setShowPremiumModal(true);
      return;
    }
    
    const testTitle = systemPrompt.match(/administering the (.*?)\s/)?.[1] || 'Test_Result';
    const date = new Date().toISOString().split('T')[0];
    let formattedContent = `MindWell AI - ${testTitle} Results\n`;
    formattedContent += `Date: ${date}\n\n`;
    formattedContent += "--- CHAT TRANSCRIPT ---\n\n";

    formattedContent += messages.map(msg => {
        return `${msg.sender} (${msg.timestamp.toLocaleTimeString()}):\n${msg.text}`;
    }).join('\n\n');
    
    formattedContent += "\n\n--- END OF REPORT ---";

    const blob = new Blob([formattedContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${testTitle}_${date}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };
  
  const handleUpgradeClick = () => {
    playSound(SOUNDS.CLICK, isMuted);
    alert('Please navigate to the Pricing page to upgrade.');
    setShowPremiumModal(false);
  }

  return (
    <>
      <div className="flex flex-col h-[80vh] bg-slate-100 rounded-lg shadow-lg">
        <div className="flex-1 p-4 overflow-y-auto">
          {messages.map((msg, index) => (
            <ChatMessage key={index} message={msg} />
          ))}
          {isLoading && messages[messages.length-1]?.sender === MessageSender.USER && (
              <div className="flex items-start gap-3 my-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center bg-primary text-white">
                      <BotIcon className="w-6 h-6"/>
                  </div>
                  <div className="p-3 rounded-lg bg-white shadow">
                      <div className="flex items-center space-x-1">
                          <span className="w-2 h-2 bg-primary rounded-full animate-bounce delay-75"></span>
                          <span className="w-2 h-2 bg-primary rounded-full animate-bounce delay-150"></span>
                          <span className="w-2 h-2 bg-primary rounded-full animate-bounce delay-300"></span>
                      </div>
                  </div>
              </div>
          )}
          <div ref={messagesEndRef} />
        </div>
        <div className="p-4 bg-white border-t border-slate-200">
          {isFreeLimitReached && (
            <div className="text-center text-sm text-red-500 mb-2">
              You've reached your daily message limit for the free plan. Please upgrade for unlimited access.
            </div>
          )}
          <div className="flex items-center gap-2">
            {isTestCompleted && (
              <button
                onClick={handleDownloadResult}
                className="p-3 border border-slate-300 rounded-lg hover:bg-slate-100 transition-colors"
                aria-label="Download Test Result"
              >
                <DownloadIcon className="w-5 h-5 text-primary" />
              </button>
            )}
            <div className="relative flex-grow">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder={isFreeLimitReached ? 'Daily limit reached' : "Type your message..."}
                className="w-full p-3 pr-12 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary focus:outline-none transition-shadow"
                disabled={isLoading || isFreeLimitReached}
              />
              <button
                onClick={handleSend}
                disabled={isLoading || input.trim() === '' || isFreeLimitReached}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-primary text-white disabled:bg-slate-400 hover:bg-primary/90 transition-colors"
              >
                <SendIcon className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
      {showPremiumModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white p-8 rounded-lg shadow-2xl max-w-sm text-center">
                <h2 className="text-2xl font-bold text-dark mb-4">Premium Feature</h2>
                <p className="text-gray-600 mb-6">Downloading test results is available exclusively for our Premium members. Upgrade to save and track your progress.</p>
                <button 
                    onClick={handleUpgradeClick}
                    className="w-full bg-accent text-white font-bold py-3 px-4 rounded-lg hover:bg-accent/90 transition-colors duration-200"
                >
                    Upgrade to Premium
                </button>
                <button 
                    onClick={() => setShowPremiumModal(false)}
                    className="w-full mt-3 text-gray-500 hover:text-dark"
                >
                    Maybe Later
                </button>
            </div>
        </div>
      )}
    </>
  );
};

export default ChatView;