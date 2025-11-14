
import React, { useState, useCallback } from 'react';
import type { FlashcardData } from './types';
import { generateFlashcards } from './services/geminiService';
import Flashcard from './components/Flashcard';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorDisplay from './components/ErrorDisplay';

const App: React.FC = () => {
  const [topic, setTopic] = useState<string>('');
  const [flashcards, setFlashcards] = useState<FlashcardData[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateClick = useCallback(async () => {
    if (!topic.trim()) {
      setError('Please enter a topic.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setFlashcards([]);

    try {
      const generatedCards = await generateFlashcards(topic);
      setFlashcards(generatedCards);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [topic]);
  
  const handleTopicChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setTopic(e.target.value);
    if(error){
      setError(null);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-gray-100 flex flex-col items-center p-4 sm:p-6 md:p-8 font-sans">
      <header className="w-full max-w-4xl text-center mb-8">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-blue-600">
          Gemini Flash Maker
        </h1>
        <p className="text-slate-400 mt-2 text-lg">
          Enter a topic and instantly get a set of study flashcards.
        </p>
      </header>

      <main className="w-full max-w-2xl flex flex-col items-center">
        <div className="w-full p-6 bg-slate-800 rounded-lg shadow-2xl">
          <label htmlFor="topic-input" className="block text-lg font-medium text-slate-300 mb-2">
            What do you want to study?
          </label>
          <textarea
            id="topic-input"
            value={topic}
            onChange={handleTopicChange}
            placeholder="e.g., 'The basics of Photosynthesis', 'World War II Key Events', 'React Hooks'"
            className="w-full h-32 p-3 bg-slate-700 text-gray-100 border-2 border-slate-600 rounded-md focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition-all duration-300 resize-none"
          />
          <button
            onClick={handleGenerateClick}
            disabled={isLoading || !topic.trim()}
            className="mt-4 w-full bg-sky-600 text-white font-bold py-3 px-4 rounded-md hover:bg-sky-700 disabled:bg-slate-500 disabled:cursor-not-allowed transition-colors duration-300 flex items-center justify-center"
          >
            {isLoading ? (
              <>
                <LoadingSpinner />
                <span className="ml-2">Generating...</span>
              </>
            ) : (
              'Generate Flashcards'
            )}
          </button>
        </div>

        {error && <ErrorDisplay message={error} />}

        {flashcards.length > 0 && (
          <div className="w-full mt-12">
            <h2 className="text-2xl font-bold text-center mb-6 text-slate-200">Your Flashcards</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
              {flashcards.map((card, index) => (
                <Flashcard key={index} question={card.question} answer={card.answer} />
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
