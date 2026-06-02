import React, { useState } from 'react';

export default function VocabularyCard({ word, isFlipped, onFlip, isLearned }) {
  const [isPlaying, setIsPlaying] = useState(false);

  const playPronunciation = (e) => {
    e.stopPropagation();
    
    // Cancel any ongoing speech
    window.speechSynthesis.cancel();
    
    setIsPlaying(true);
    
    const utterance = new SpeechSynthesisUtterance(word.word);
    utterance.lang = 'en-US';
    utterance.rate = 0.8; // Slower speech for clarity
    utterance.pitch = 1;
    utterance.volume = 1;
    
    utterance.onend = () => {
      setIsPlaying(false);
    };
    
    utterance.onerror = () => {
      setIsPlaying(false);
    };
    
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div
      onClick={onFlip}
      className="cursor-pointer h-96 perspective"
    >
      <div
        className={`relative w-full h-full transition-transform duration-500 transform ${
          isFlipped ? 'rotateY-180' : ''
        }`}
        style={{
          transformStyle: 'preserve-3d',
          transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
        }}
      >
        {/* Front of card */}
        <div
          className="absolute w-full h-full bg-gradient-to-br from-indigo-500 via-purple-600 to-pink-600 rounded-2xl shadow-2xl p-8 flex flex-col items-center justify-center text-white border border-white/20"
          style={{ backfaceVisibility: 'hidden' }}
        >
          <div className="text-8xl mb-6 animate-float">{word.image}</div>
          <h2 className="text-5xl font-black mb-4 text-center">{word.word}</h2>
          <p className="text-2xl text-white/80 italic mb-4">{word.pronunciation}</p>
          
          {/* Pronunciation Audio Button */}
          <button
            onClick={playPronunciation}
            disabled={isPlaying}
            className={`mb-4 px-6 py-3 rounded-full font-bold text-lg transition-all duration-200 flex items-center gap-2 ${
              isPlaying
                ? 'bg-white/30 text-white cursor-not-allowed'
                : 'bg-white text-indigo-600 hover:bg-white/90 active:scale-95'
            }`}
          >
            <span className="text-xl">{isPlaying ? '🔊' : '🔉'}</span>
            {isPlaying ? 'Memutar...' : 'Dengarkan'}
          </button>
          
          <p className="text-lg text-white/60 text-center">Klik untuk melihat arti</p>
          {isLearned && (
            <div className="absolute top-4 right-4 bg-green-400 text-white px-4 py-2 rounded-full font-bold shadow-lg">
              ✓ Sudah Dipelajari
            </div>
          )}
        </div>

        {/* Back of card */}
        <div
          className="absolute w-full h-full bg-gradient-to-br from-emerald-500 via-teal-600 to-cyan-600 rounded-2xl shadow-2xl p-8 flex flex-col justify-center text-white border border-white/20"
          style={{
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
          }}
        >
          <div className="mb-6">
            <h3 className="text-2xl font-bold mb-2">📝 Arti</h3>
            <p className="text-3xl font-black mb-4">{word.meaning}</p>
            <p className="text-xl text-white/80">({word.indonesian})</p>
          </div>

          <div className="border-t-2 border-white/30 pt-6">
            <h3 className="text-2xl font-bold mb-2">💬 Contoh Kalimat</h3>
            <p className="text-lg mb-2 italic">"{word.exampleSentence}"</p>
            <p className="text-lg text-white/80">"{word.exampleTranslation}"</p>
          </div>

          <p className="text-sm text-white/60 mt-6 text-center">Klik untuk kembali</p>
        </div>
      </div>
    </div>
  );
}
