
import React, { useState } from 'react';
import { GeneratedDocs } from '../types';
import { ClipboardIcon, CheckIcon } from './IconComponents';

interface DocumentViewerProps {
  docs: GeneratedDocs;
  onReset: () => void;
}

type DocKey = keyof GeneratedDocs;

const docTabs: { key: DocKey, title: string }[] = [
    { key: 'executiveSummary', title: 'Executive Summary' },
    { key: 'projectRequirementsDocument', title: 'PRD' },
    { key: 'technicalSpecifications', title: 'Tech Specs' },
    { key: 'creativeBrief', title: 'Creative Brief' },
    { key: 'competitiveAnalysis', title: 'Competitive Analysis' },
];

export const DocumentViewer: React.FC<DocumentViewerProps> = ({ docs, onReset }) => {
  const [activeTab, setActiveTab] = useState<DocKey>('executiveSummary');
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    const fullText = docTabs.map(tab => `## ${tab.title}\n\n${docs[tab.key]}`).join('\n\n---\n\n');
    navigator.clipboard.writeText(fullText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  
  const handleEmail = () => {
    const subject = encodeURIComponent("Project Brief from Godigi Assistant");
    const body = encodeURIComponent(
      `Hello Godigi Team,\n\nPlease find the generated project brief below.\n\n---\n\n` +
      docTabs.map(tab => `## ${tab.title}\n\n${docs[tab.key]}`).join('\n\n---\n\n')
    );
    window.location.href = `mailto:?subject=${subject}&body=${body}`;
  };

  return (
    <div className="flex flex-col h-full animate-fade-in">
      <div className="p-4 text-center">
        <h2 className="text-3xl font-bold text-white">Your Project Brief is Ready!</h2>
        <p className="text-dark-text-secondary mt-1">Review the generated documents below.</p>
      </div>
      
      <div className="flex justify-center border-b border-gray-700 px-4">
        <div className="flex space-x-1 sm:space-x-4 overflow-x-auto">
          {docTabs.map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`py-3 px-2 sm:px-4 text-sm sm:text-base font-medium whitespace-nowrap transition-colors ${
                activeTab === tab.key
                  ? 'border-b-2 border-brand-primary text-brand-primary'
                  : 'text-dark-text-secondary hover:text-white'
              }`}
            >
              {tab.title}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 prose prose-invert prose-sm sm:prose-base max-w-none prose-headings:text-white prose-a:text-brand-primary prose-strong:text-white">
        <div dangerouslySetInnerHTML={{ __html: docs[activeTab].replace(/\n/g, '<br />') }} />
      </div>

      <div className="p-4 border-t border-gray-700 flex flex-col sm:flex-row items-center justify-center gap-4">
        <button onClick={handleCopy} className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 bg-dark-input text-white font-semibold rounded-lg hover:bg-gray-600 transition-colors">
          {copied ? <CheckIcon className="w-5 h-5 text-green-400" /> : <ClipboardIcon className="w-5 h-5" />}
          {copied ? 'Copied!' : 'Copy All Docs'}
        </button>
         <button onClick={handleEmail} className="w-full sm:w-auto px-6 py-3 bg-brand-secondary text-white font-semibold rounded-lg hover:bg-green-500 transition-colors">
          Email Brief
        </button>
        <button onClick={onReset} className="w-full sm:w-auto px-6 py-3 bg-brand-primary text-white font-semibold rounded-lg hover:bg-indigo-500 transition-colors">
          Start New Brief
        </button>
      </div>
    </div>
  );
};
