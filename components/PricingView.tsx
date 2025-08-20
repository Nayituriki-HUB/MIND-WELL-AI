import React from 'react';
import { SubscriptionStatus } from '../types';
import { PREMIUM_PRICE, FREE_TIER_LIMIT, SOUNDS } from '../constants';
import { useApp } from '../App';
import { playSound } from '../services/audioService';

const FeatureListItem: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <li className="flex items-center space-x-3">
        <svg className="flex-shrink-0 w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>
        <span>{children}</span>
    </li>
);

const PricingCard: React.FC<{
    title: string;
    price: string;
    priceDetails: string;
    features: string[];
    isCurrentPlan: boolean;
    onSelect: () => void;
    isPopular?: boolean;
}> = ({ title, price, priceDetails, features, isCurrentPlan, onSelect, isPopular }) => {
    const { isMuted } = useApp();
    const handleSelect = () => {
        playSound(SOUNDS.CLICK, isMuted);
        onSelect();
    }

    return (
        <div className={`p-8 bg-white rounded-lg shadow-lg border-2 ${isPopular ? 'border-primary' : 'border-transparent'} relative`}>
             {isPopular && <div className="absolute top-0 right-4 -mt-4 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full">MOST POPULAR</div>}
            <h3 className="text-2xl font-bold text-dark">{title}</h3>
            <div className="my-4 flex items-baseline">
                <span className="text-5xl font-extrabold">${price}</span>
                <span className="ml-2 text-xl font-semibold text-gray-500">{priceDetails}</span>
            </div>
            <ul className="space-y-3 text-gray-600">
                {features.map((feature, index) => <FeatureListItem key={index}>{feature}</FeatureListItem>)}
            </ul>
            <button
                onClick={handleSelect}
                disabled={isCurrentPlan}
                className={`w-full mt-8 font-bold py-3 px-4 rounded-lg transition-colors duration-200 ${
                    isCurrentPlan 
                        ? 'bg-gray-300 text-gray-500 cursor-not-allowed' 
                        : isPopular 
                        ? 'bg-primary text-white hover:bg-primary/90' 
                        : 'bg-secondary text-white hover:bg-secondary/90'}`
                }
            >
                {isCurrentPlan ? 'Current Plan' : `Choose ${title}`}
            </button>
        </div>
    );
};

const PricingView: React.FC = () => {
  const { subscription, setSubscription } = useApp();

  const freeFeatures = [
    `AI Chatbot (${FREE_TIER_LIMIT} messages/day)`,
    `Psychological Tests (${FREE_TIER_LIMIT} tests/day)`,
    "Daily Mood Check-ins",
    "Ad-Supported",
  ];

  const premiumFeatures = [
    "Unlimited AI Chatbot conversations",
    "Unlimited Psychological Tests",
    "Downloadable Test Results",
    "Live chat/video with certified psychologists",
    "Advanced mood tracking & insights",
    "Ad-Free Experience",
  ];

  return (
    <div className="animate-fade-in">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-extrabold text-dark">Choose Your Plan</h1>
        <p className="mt-2 text-lg text-gray-600">Unlock the full potential of MindWell AI.</p>
      </div>
      <div className="grid lg:grid-cols-2 gap-10 max-w-4xl mx-auto">
        <PricingCard 
            title="Free"
            price="0"
            priceDetails="/forever"
            features={freeFeatures}
            isCurrentPlan={subscription === SubscriptionStatus.FREE || subscription === SubscriptionStatus.TRIAL}
            onSelect={() => setSubscription(SubscriptionStatus.FREE)}
        />
        <PricingCard 
            title="Premium"
            price={PREMIUM_PRICE.toString()}
            priceDetails="/month"
            features={premiumFeatures}
            isCurrentPlan={subscription === SubscriptionStatus.PREMIUM}
            onSelect={() => setSubscription(SubscriptionStatus.PREMIUM)}
            isPopular={true}
        />
      </div>
    </div>
  );
};

export default PricingView;