
import React, { useState } from 'react';

interface FlashcardProps {
  question: string;
  answer: string;
}

const Flashcard: React.FC<FlashcardProps> = ({ question, answer }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  const handleClick = () => {
    setIsFlipped(!isFlipped);
  };

  return (
    <div
      className="w-full h-64 perspective-1000 cursor-pointer group"
      onClick={handleClick}
    >
      <div
        className={`relative w-full h-full transition-transform duration-700 ease-in-out transform-style-preserve-3d ${isFlipped ? 'rotate-y-180' : ''}`}
      >
        {/* Front of the card (Question) */}
        <div className="absolute w-full h-full backface-hidden bg-slate-700 rounded-lg shadow-lg p-6 flex flex-col justify-center items-center text-center">
          <h3 className="text-sm font-semibold text-sky-400 mb-2">QUESTION</h3>
          <p className="text-lg text-gray-100">{question}</p>
           <div className="absolute bottom-4 text-xs text-slate-400 group-hover:text-sky-300 transition-colors">Click to flip</div>
        </div>
        
        {/* Back of the card (Answer) */}
        <div className="absolute w-full h-full backface-hidden bg-sky-800 rounded-lg shadow-lg p-6 flex flex-col justify-center items-center text-center rotate-y-180">
          <h3 className="text-sm font-semibold text-sky-300 mb-2">ANSWER</h3>
          <p className="text-lg text-white">{answer}</p>
          <div className="absolute bottom-4 text-xs text-sky-200 group-hover:text-white transition-colors">Click to flip</div>
        </div>
      </div>
      <style>{`
        .perspective-1000 { perspective: 1000px; }
        .transform-style-preserve-3d { transform-style: preserve-3d; }
        .rotate-y-180 { transform: rotateY(180deg); }
        .backface-hidden { backface-visibility: hidden; -webkit-backface-visibility: hidden; }
      `}</style>
    </div>
  );
};

export default Flashcard;
