import React, { useState } from 'react';
import type { Doctor } from '../types';
import { SubscriptionStatus } from '../types';
import { DOCTORS, SOUNDS } from '../constants';
import { useApp } from '../App';
import { playSound } from '../services/audioService';

const DoctorCard: React.FC<{ doctor: Doctor, onConnect: () => void }> = ({ doctor, onConnect }) => {
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-1 transition-transform duration-300">
      <img src={doctor.imageUrl} alt={doctor.name} className="w-full h-48 object-cover" />
      <div className="p-6">
        <h3 className="text-xl font-bold text-dark">{doctor.name}</h3>
        <p className="text-primary font-semibold mt-1">{doctor.specialty}</p>
        <p className="text-gray-600 mt-4 text-sm h-24 overflow-y-auto">{doctor.bio}</p>
        <div className="mt-4">
          <span className="font-semibold text-sm">Languages: </span>
          <span className="text-sm text-gray-700">{doctor.languages.join(', ')}</span>
        </div>
        <button 
          onClick={onConnect}
          className="w-full mt-6 bg-primary text-white font-bold py-2 px-4 rounded-lg hover:bg-primary/90 transition-colors duration-200"
        >
          Connect Now
        </button>
      </div>
    </div>
  );
};


const DoctorsView: React.FC = () => {
    const { subscription, isMuted } = useApp();
    const [showPremiumModal, setShowPremiumModal] = useState(false);

    const handleConnect = () => {
        playSound(SOUNDS.CLICK, isMuted);
        if(subscription === SubscriptionStatus.PREMIUM) {
            alert("Connecting you to a doctor... (This is a demo feature)");
        } else {
            setShowPremiumModal(true);
        }
    }

    const handleUpgradeClick = () => {
        playSound(SOUNDS.CLICK, isMuted);
        alert('Please navigate to the Pricing page to upgrade.');
        setShowPremiumModal(false);
    }
    
  return (
    <div className="animate-fade-in">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-dark">Connect with a Professional</h1>
        <p className="mt-2 text-gray-600">Access our network of certified psychologists for live chat and video sessions.</p>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {DOCTORS.map(doctor => (
          <DoctorCard key={doctor.id} doctor={doctor} onConnect={handleConnect}/>
        ))}
      </div>

      {showPremiumModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white p-8 rounded-lg shadow-2xl max-w-sm text-center">
                <h2 className="text-2xl font-bold text-dark mb-4">Premium Feature</h2>
                <p className="text-gray-600 mb-6">Live sessions with certified psychologists are available exclusively for our Premium members.</p>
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
    </div>
  );
};

export default DoctorsView;
