
import React, { useState, useEffect } from 'react';
import { CloseIcon } from './icons';

interface AdModalProps {
  onClose: () => void;
}

const AdModal: React.FC<AdModalProps> = ({ onClose }) => {
  const adDuration = 5;
  const [countdown, setCountdown] = useState(adDuration);
  const earningsPerSecond = 10;
  const [earnings, setEarnings] = useState(0);

  useEffect(() => {
    if (countdown > 0) {
      const timer = setInterval(() => {
        setCountdown(prev => prev - 1);
        setEarnings(prev => prev + earningsPerSecond);
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [countdown]);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-[100]">
      <div className="bg-dark text-white p-6 rounded-lg shadow-2xl w-full max-w-md mx-4 relative">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-bold">Ad Sponsored by MindWell AI</h3>
          {countdown === 0 && (
            <button onClick={onClose} className="text-gray-400 hover:text-white">
              <CloseIcon className="w-6 h-6" />
            </button>
          )}
        </div>
        
        <div className="aspect-video bg-black flex items-center justify-center rounded-md mb-4">
            <p className="text-gray-400">Video Ad Placeholder</p>
        </div>

        <div className="text-center">
            {countdown > 0 ? (
                <p>You can close this ad in <span className="font-bold text-lg">{countdown}</span> seconds.</p>
            ) : (
                <p className="text-secondary font-bold">Thank you for supporting our free services!</p>
            )}
            <p className="text-xs text-gray-500 mt-2">
                Simulated Earnings: <span className="font-mono text-secondary">${earnings.toFixed(2)}</span>
            </p>
        </div>

        {countdown === 0 && (
            <button
                onClick={onClose}
                className="w-full mt-4 bg-primary text-white font-bold py-2 rounded-lg"
            >
                Continue to App
            </button>
        )}
      </div>
    </div>
  );
};

export default AdModal;
