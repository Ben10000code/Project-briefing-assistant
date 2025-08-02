
import React from 'react';
import { FileTextIcon } from './IconComponents';

interface WelcomeScreenProps {
  onStart: () => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onStart }) => {
  return (
    <div className="text-center flex flex-col items-center justify-center h-full p-6 animate-fade-in">
        <FileTextIcon className="w-20 h-20 text-brand-primary mb-6"/>
        <h2 className="text-4xl font-extrabold text-white mb-4">Create Your Project Brief</h2>
        <p className="max-w-2xl text-lg text-dark-text-secondary mb-8">
            Let's build something amazing together. This intelligent assistant will guide you through our project questionnaire in just a few minutes. You can use your voice or type your answers.
        </p>
        <button
            onClick={onStart}
            className="px-8 py-4 bg-brand-primary text-white font-bold text-lg rounded-full hover:bg-indigo-500 transition-all duration-300 transform hover:scale-105 shadow-lg"
        >
            Let's Get Started
        </button>
        <p className="text-sm text-dark-text-secondary mt-6">
            Based on your answers, we'll generate a complete project plan.
        </p>
    </div>
  );
};
