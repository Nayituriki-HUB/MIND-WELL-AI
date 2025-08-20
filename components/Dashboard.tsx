import React, { useState } from 'react';
import { getMindfulnessExercise } from '../services/geminiService';
import { SmileIcon } from './icons';
import { useApp } from '../App';
import { playSound } from '../services/audioService';
import { SOUNDS } from '../constants';

interface DashboardProps {
  onStartChat: () => void;
}

const MoodButton: React.FC<{ mood: string; emoji: string; onSelect: (mood: string) => void }> = ({ mood, emoji, onSelect }) => {
    const { isMuted } = useApp();
    const handleSelect = () => {
        playSound(SOUNDS.MOOD_SELECT, isMuted);
        onSelect(mood);
    }
    return (
        <button onClick={handleSelect} className="flex flex-col items-center space-y-2 p-4 rounded-lg bg-white shadow hover:shadow-lg hover:scale-105 transition-transform duration-200">
            <span className="text-4xl">{emoji}</span>
            <span className="text-sm font-medium text-gray-600">{mood}</span>
        </button>
    );
}

const Dashboard: React.FC<DashboardProps> = ({ onStartChat }) => {
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const [mindfulnessExercise, setMindfulnessExercise] = useState('');
  const [isLoadingExercise, setIsLoadingExercise] = useState(false);
  const { subscription, isMuted } = useApp();

  const handleFetchExercise = async () => {
    playSound(SOUNDS.CLICK, isMuted);
    setIsLoadingExercise(true);
    const exercise = await getMindfulnessExercise();
    setMindfulnessExercise(exercise);
    setIsLoadingExercise(false);
  };
  
  const handleStartChatClick = () => {
      playSound(SOUNDS.CLICK, isMuted);
      onStartChat();
  }

  const greeting = subscription === 'PREMIUM' ? 'Welcome back, Premium User!' : 'Welcome to MindWell AI!';

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="text-center p-6 bg-white rounded-lg shadow-md">
        <h1 className="text-3xl font-bold text-dark">{greeting}</h1>
        <p className="mt-2 text-gray-600">Your personal space for mental wellness.</p>
      </div>

      <div className="p-6 bg-white rounded-lg shadow-md">
        <h2 className="text-xl font-semibold text-dark flex items-center"><SmileIcon className="w-6 h-6 mr-2 text-secondary" /> Daily Check-in</h2>
        <p className="text-gray-500 mt-1 mb-4">How are you feeling today?</p>
        {!selectedMood ? (
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <MoodButton mood="Happy" emoji="😄" onSelect={setSelectedMood} />
            <MoodButton mood="Calm" emoji="😌" onSelect={setSelectedMood} />
            <MoodButton mood="Okay" emoji="😐" onSelect={setSelectedMood} />
            <MoodButton mood="Sad" emoji="😢" onSelect={setSelectedMood} />
            <MoodButton mood="Anxious" emoji="😟" onSelect={setSelectedMood} />
          </div>
        ) : (
          <div className="text-center p-4 bg-secondary/10 rounded-lg">
            <p className="font-semibold text-secondary-dark">Thanks for sharing! You're feeling {selectedMood.toLowerCase()} today.</p>
            <button onClick={() => setSelectedMood(null)} className="mt-2 text-sm text-primary hover:underline">Log a different mood</button>
          </div>
        )}
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="p-6 bg-white rounded-lg shadow-md">
          <h2 className="text-xl font-semibold text-dark">AI Companion</h2>
          <p className="text-gray-500 mt-1 mb-4">Need to talk? I'm here to listen, 24/7.</p>
          <button 
            onClick={handleStartChatClick}
            className="w-full bg-primary text-white font-bold py-3 px-4 rounded-lg hover:bg-primary/90 transition-colors duration-200 shadow-md"
          >
            Start a Conversation
          </button>
        </div>

        <div className="p-6 bg-white rounded-lg shadow-md">
          <h2 className="text-xl font-semibold text-dark">Mindfulness Moment</h2>
          <p className="text-gray-500 mt-1 mb-4">Take a short break to recenter yourself.</p>
          <button 
            onClick={handleFetchExercise}
            disabled={isLoadingExercise}
            className="w-full bg-accent text-white font-bold py-3 px-4 rounded-lg hover:bg-accent/90 transition-colors duration-200 shadow-md disabled:bg-gray-400"
          >
            {isLoadingExercise ? 'Generating...' : 'Get a Mindfulness Exercise'}
          </button>
        </div>
      </div>
      
      {mindfulnessExercise && (
        <div className="p-6 bg-white rounded-lg shadow-md animate-fade-in">
          <h3 className="text-lg font-semibold text-dark">Your Mindfulness Exercise</h3>
          <p className="mt-2 text-gray-700 whitespace-pre-wrap">{mindfulnessExercise}</p>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
