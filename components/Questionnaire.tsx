
import React, { useState, useEffect } from 'react';
import { Question, ChatMessage, ProjectBrief } from '../types';
import { useSpeechRecognition } from '../hooks/useSpeechRecognition';
import { MicIcon, SendIcon } from './IconComponents';
import { ChatBubble } from './ChatBubble';
import { ProgressIndicator } from './ProgressIndicator';

interface QuestionnaireProps {
  currentQuestion: Question;
  onSubmit: (questionId: keyof ProjectBrief, answer: string | string[]) => void;
  chatHistory: ChatMessage[];
  progress: number;
  bottomOfChatRef: React.RefObject<HTMLDivElement>;
}

export const Questionnaire: React.FC<QuestionnaireProps> = ({ currentQuestion, onSubmit, chatHistory, progress, bottomOfChatRef }) => {
  const [textInput, setTextInput] = useState('');
  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);
  
  const handleSpeechResult = (result: string) => {
    setTextInput(result);
  };

  const { isListening, transcript, start, stop, isSupported } = useSpeechRecognition(handleSpeechResult);
  
  useEffect(() => {
      setTextInput(transcript);
  }, [transcript]);

  useEffect(() => {
    // Reset inputs when question changes
    setTextInput('');
    setSelectedOptions([]);
  }, [currentQuestion]);

  const handleTextSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (textInput.trim()) {
      onSubmit(currentQuestion.id, textInput.trim());
      setTextInput('');
    }
  };
  
  const handleOptionClick = (option: string) => {
    if (currentQuestion.type === 'multiple-choice') {
        const newSelection = selectedOptions.includes(option)
            ? selectedOptions.filter(item => item !== option)
            : [...selectedOptions, option];
        setSelectedOptions(newSelection);
    } else {
        onSubmit(currentQuestion.id, option);
    }
  };

  const handleMultipleChoiceSubmit = () => {
    if (selectedOptions.length > 0) {
        onSubmit(currentQuestion.id, selectedOptions);
    }
  };

  const renderInput = () => {
    switch (currentQuestion.type) {
      case 'text':
        return (
          <form onSubmit={handleTextSubmit} className="flex items-center w-full space-x-2">
            <input
              type="text"
              value={isListening ? transcript : textInput}
              onChange={(e) => setTextInput(e.target.value)}
              placeholder="Type your answer or use the mic..."
              className="flex-1 bg-dark-input border border-gray-600 rounded-full py-3 px-5 text-dark-text focus:ring-2 focus:ring-brand-primary focus:outline-none"
              disabled={isListening}
            />
            {isSupported && (
              <button
                type="button"
                onClick={isListening ? stop : start}
                className={`p-3 rounded-full transition-colors ${isListening ? 'bg-red-500 text-white animate-pulse' : 'bg-brand-primary text-white hover:bg-indigo-500'}`}
              >
                <MicIcon className="w-6 h-6" />
              </button>
            )}
            <button type="submit" className="p-3 bg-brand-secondary text-white rounded-full hover:bg-green-500">
              <SendIcon className="w-6 h-6" />
            </button>
          </form>
        );
      case 'budget':
      case 'single-choice':
        return (
            <div className="flex flex-wrap gap-3 justify-center">
                {currentQuestion.options?.map(option => (
                    <button key={option} onClick={() => handleOptionClick(option)} className="px-6 py-3 bg-dark-input hover:bg-brand-primary hover:text-white transition-colors rounded-full font-medium">
                        {option}
                    </button>
                ))}
            </div>
        );
      case 'multiple-choice':
        return (
            <div>
                <div className="flex flex-wrap gap-3 justify-center">
                    {currentQuestion.options?.map(option => (
                        <button key={option} onClick={() => handleOptionClick(option)} className={`px-6 py-3 transition-colors rounded-full font-medium ${selectedOptions.includes(option) ? 'bg-brand-primary text-white' : 'bg-dark-input hover:bg-gray-600'}`}>
                            {option}
                        </button>
                    ))}
                </div>
                {selectedOptions.length > 0 && 
                    <div className="text-center mt-4">
                        <button onClick={handleMultipleChoiceSubmit} className="px-8 py-3 bg-brand-secondary text-white font-bold rounded-full hover:bg-green-500 transition-colors">
                            Confirm Selection
                        </button>
                    </div>
                }
            </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="h-full flex flex-col">
      <div className="flex-1 space-y-4 overflow-y-auto pr-2">
        {chatHistory.map((msg, index) => (
          <ChatBubble key={index} message={msg} />
        ))}
        <div ref={bottomOfChatRef} />
      </div>
      <div className="mt-4 pt-4 border-t border-gray-700">
        <div className="mb-4 px-2">
            <ProgressIndicator progress={progress} />
        </div>
        <div className="p-4 bg-dark-card rounded-b-xl">
          {renderInput()}
        </div>
      </div>
    </div>
  );
};
