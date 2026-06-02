import React, { useState } from 'react';
import Home from './components/Home';
import VocabularyLesson from './components/VocabularyLesson';
import QuizGame from './components/QuizGame';
import PracticalActivity from './components/PracticalActivity';
import './styles/index.css';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'vocabulary':
        return <VocabularyLesson />;
      case 'quiz':
        return <QuizGame />;
      case 'practice':
        return <PracticalActivity />;
      default:
        return <Home onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-900">
      {/* Navigation Bar */}
      <nav className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 shadow-2xl sticky top-0 z-50 border-b-4 border-yellow-400">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <button
            onClick={() => setCurrentPage('home')}
            className="flex items-center gap-3 group"
          >
            <div className="text-4xl animate-float">🎯</div>
            <div>
              <div className="text-2xl font-black gradient-text logo-glow">VocPOCKET</div>
              <div className="text-xs font-bold text-yellow-200 hidden sm:block tracking-widest">VOCABULARY MASTERY</div>
            </div>
          </button>
          <div className="flex gap-2 md:gap-4 flex-wrap">
            <button
              onClick={() => setCurrentPage('vocabulary')}
              className={`px-5 py-2.5 rounded-xl font-bold text-sm md:text-base transition-all transform hover:scale-110 ${
                currentPage === 'vocabulary'
                  ? 'bg-yellow-400 text-slate-900 shadow-lg shadow-yellow-400/50'
                  : 'bg-white/20 text-white hover:bg-white/40 backdrop-blur-sm'
              }`}
            >
              📚 Vocabulary
            </button>
            <button
              onClick={() => setCurrentPage('quiz')}
              className={`px-5 py-2.5 rounded-xl font-bold text-sm md:text-base transition-all transform hover:scale-110 ${
                currentPage === 'quiz'
                  ? 'bg-green-400 text-slate-900 shadow-lg shadow-green-400/50'
                  : 'bg-white/20 text-white hover:bg-white/40 backdrop-blur-sm'
              }`}
            >
              🎮 Quiz
            </button>
            <button
              onClick={() => setCurrentPage('practice')}
              className={`px-5 py-2.5 rounded-xl font-bold text-sm md:text-base transition-all transform hover:scale-110 ${
                currentPage === 'practice'
                  ? 'bg-pink-400 text-slate-900 shadow-lg shadow-pink-400/50'
                  : 'bg-white/20 text-white hover:bg-white/40 backdrop-blur-sm'
              }`}
            >
              💬 Practice
            </button>
          </div>
        </div>
      </nav>

      {/* Page Content */}
      <div className="min-h-screen">
        {renderPage()}
      </div>
    </div>
  );
}
