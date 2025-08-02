
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { ProjectBrief, ChatMessage, AppStatus, GeneratedDocs } from './types';
import { QUESTIONNAIRE, INITIAL_BRIEF } from './constants';
import { generateProjectDocuments } from './services/geminiService';
import { WelcomeScreen } from './components/WelcomeScreen';
import { Questionnaire } from './components/Questionnaire';
import { GeneratingDocsScreen } from './components/GeneratingDocsScreen';
import { DocumentViewer } from './components/DocumentViewer';

const App: React.FC = () => {
  const [status, setStatus] = useState<AppStatus>(AppStatus.Welcome);
  const [brief, setBrief] = useState<ProjectBrief>(INITIAL_BRIEF);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
  const [generatedDocs, setGeneratedDocs] = useState<GeneratedDocs | null>(null);
  const [error, setError] = useState<string | null>(null);

  const bottomOfChatRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    bottomOfChatRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatHistory]);

  const loadStateFromStorage = () => {
    try {
      const savedBrief = localStorage.getItem('projectBrief');
      const savedIndex = localStorage.getItem('questionIndex');
      if (savedBrief && savedIndex) {
        setBrief(JSON.parse(savedBrief));
        setCurrentQuestionIndex(parseInt(savedIndex, 10));
        setStatus(AppStatus.Briefing);
        // Rebuild chat history on load
        const restoredBrief = JSON.parse(savedBrief);
        const restoredIndex = parseInt(savedIndex, 10);
        let history: ChatMessage[] = [];
        for (let i = 0; i < restoredIndex; i++) {
            history.push({ author: 'ai', content: QUESTIONNAIRE[i].text });
            const answer = restoredBrief[QUESTIONNAIRE[i].id];
            if(answer) {
                 history.push({ author: 'user', content: Array.isArray(answer) ? answer.join(', ') : String(answer) });
            }
        }
         if (restoredIndex < QUESTIONNAIRE.length) {
            history.push({ author: 'ai', content: QUESTIONNAIRE[restoredIndex].text });
        }
        setChatHistory(history);
      }
    } catch (e) {
      console.error("Failed to load state from localStorage", e);
      localStorage.clear();
    }
  };
  
  const saveStateToStorage = useCallback(() => {
    try {
      localStorage.setItem('projectBrief', JSON.stringify(brief));
      localStorage.setItem('questionIndex', currentQuestionIndex.toString());
    } catch (e) {
      console.error("Failed to save state to localStorage", e);
    }
  }, [brief, currentQuestionIndex]);

  useEffect(() => {
    loadStateFromStorage();
  }, []);

  useEffect(() => {
    if (status === AppStatus.Briefing) {
      saveStateToStorage();
    }
  }, [brief, currentQuestionIndex, status, saveStateToStorage]);

  const startBriefing = () => {
    setChatHistory([{ author: 'ai', content: QUESTIONNAIRE[0].text }]);
    setStatus(AppStatus.Briefing);
  };
  
  const handleReset = () => {
    localStorage.clear();
    setBrief(INITIAL_BRIEF);
    setCurrentQuestionIndex(0);
    setChatHistory([]);
    setGeneratedDocs(null);
    setError(null);
    setStatus(AppStatus.Welcome);
  };

  const handleAnswerSubmit = async (questionId: keyof ProjectBrief, answer: string | string[]) => {
    const newBrief = { ...brief, [questionId]: answer };
    setBrief(newBrief);

    const userAnswer = Array.isArray(answer) ? answer.join(', ') : answer;
    setChatHistory(prev => [...prev, { author: 'user', content: userAnswer }]);

    const nextIndex = currentQuestionIndex + 1;

    if (nextIndex < QUESTIONNAIRE.length) {
      setCurrentQuestionIndex(nextIndex);
      setTimeout(() => {
        setChatHistory(prev => [...prev, { author: 'ai', content: QUESTIONNAIRE[nextIndex].text }]);
      }, 500);
    } else {
      setStatus(AppStatus.Generating);
      try {
        const docs = await generateProjectDocuments(newBrief);
        setGeneratedDocs(docs);
        setStatus(AppStatus.Complete);
        localStorage.removeItem('projectBrief');
        localStorage.removeItem('questionIndex');
      } catch (err) {
        console.error(err);
        setError("Sorry, there was an error generating the documents. Please try again.");
        setStatus(AppStatus.Briefing); // Go back to allow retry
      }
    }
  };

  const renderContent = () => {
    switch (status) {
      case AppStatus.Welcome:
        return <WelcomeScreen onStart={startBriefing} />;
      case AppStatus.Briefing:
        return (
          <Questionnaire
            currentQuestion={QUESTIONNAIRE[currentQuestionIndex]}
            onSubmit={handleAnswerSubmit}
            chatHistory={chatHistory}
            progress={(currentQuestionIndex / QUESTIONNAIRE.length) * 100}
            bottomOfChatRef={bottomOfChatRef}
          />
        );
      case AppStatus.Generating:
        return <GeneratingDocsScreen />;
      case AppStatus.Complete:
        return generatedDocs ? <DocumentViewer docs={generatedDocs} onReset={handleReset} /> : <GeneratingDocsScreen />;
      default:
        return <WelcomeScreen onStart={startBriefing} />;
    }
  };

  return (
    <div className="min-h-screen bg-dark-bg flex flex-col items-center justify-center p-4 font-sans">
      <div className="w-full max-w-4xl mx-auto flex flex-col h-[95vh] bg-dark-card rounded-2xl shadow-2xl overflow-hidden border border-gray-700">
        <header className="flex items-center justify-between p-4 border-b border-gray-700">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-brand-primary rounded-full flex items-center justify-center text-white font-bold text-xl">G</div>
            <div>
              <h1 className="text-xl font-bold text-white">godigi.agency</h1>
              <p className="text-sm text-dark-text-secondary">Project Briefing Assistant</p>
            </div>
          </div>
          <button
            onClick={handleReset}
            className="px-4 py-2 text-sm font-medium text-dark-text-secondary hover:bg-dark-input rounded-lg transition-colors"
          >
            Start Over
          </button>
        </header>
        <main className="flex-1 overflow-y-auto p-2 md:p-6">
          {error && <div className="p-4 mb-4 bg-red-900 text-white rounded-lg">{error}</div>}
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default App;
