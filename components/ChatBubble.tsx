
import React from 'react';
import { ChatMessage } from '../types';

interface ChatBubbleProps {
  message: ChatMessage;
}

export const ChatBubble: React.FC<ChatBubbleProps> = ({ message }) => {
  const isAI = message.author === 'ai';
  const bubbleClasses = isAI
    ? 'bg-dark-input text-dark-text self-start'
    : 'bg-brand-primary text-white self-end';

  return (
    <div className={`w-full flex ${isAI ? 'justify-start' : 'justify-end'} animate-fade-in`}>
        <div className={`max-w-xl lg:max-w-2xl px-5 py-3 rounded-2xl ${bubbleClasses} whitespace-pre-wrap`}>
            {message.content}
        </div>
    </div>
  );
};
