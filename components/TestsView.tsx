import React from 'react';
import type { Test } from '../types';
import { PSYCHOLOGICAL_TESTS, SOUNDS } from '../constants';
import { useApp } from '../App';
import { playSound } from '../services/audioService';

interface TestsViewProps {
  onStartTest: (test: Test) => void;
}

const TestCard: React.FC<{ test: Test, onStart: () => void }> = ({ test, onStart }) => {
  const { isMuted } = useApp();
  const handleStart = () => {
    playSound(SOUNDS.CLICK, isMuted);
    onStart();
  }
  return (
    <div className="bg-white p-6 rounded-lg shadow hover:shadow-xl transition-shadow duration-300 flex flex-col">
      <div className="flex items-center mb-4">
        {test.icon}
        <h3 className="ml-3 text-lg font-semibold text-dark">{test.title}</h3>
      </div>
      <p className="text-gray-600 flex-grow">{test.description}</p>
      <button
        onClick={handleStart}
        className="mt-6 bg-secondary text-white font-bold py-2 px-4 rounded-lg hover:bg-secondary/90 transition-colors duration-200 self-start"
      >
        Start Test
      </button>
    </div>
  );
};

const TestsView: React.FC<TestsViewProps> = ({ onStartTest }) => {
  return (
    <div className="animate-fade-in">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-dark">Psychological Tests</h1>
        <p className="mt-2 text-gray-600">Scientifically validated tools to help you understand your mental state. <br/> <span className="font-semibold">Disclaimer: These tests are for informational purposes only and are not a substitute for professional medical advice.</span></p>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {PSYCHOLOGICAL_TESTS.map(test => (
          <TestCard key={test.id} test={test} onStart={() => onStartTest(test)} />
        ))}
      </div>
    </div>
  );
};

export default TestsView;
