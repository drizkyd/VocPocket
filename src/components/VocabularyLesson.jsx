import React, { useState, useEffect } from 'react';
import { vocabularyData, majors } from '../data/vocabularyData';
import VocabularyCard from './VocabularyCard';

export default function VocabularyLesson() {
  const [selectedMajor, setSelectedMajor] = useState('perhotelan');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [learned, setLearned] = useState([]);
  const [shuffledVocabulary, setShuffledVocabulary] = useState([]);

  // Shuffle function
  const shuffleArray = (array) => {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
  };

  // Initialize shuffled vocabulary when major changes
  useEffect(() => {
    const vocabulary = vocabularyData[selectedMajor];
    setShuffledVocabulary(shuffleArray(vocabulary));
    setCurrentIndex(0);
    setIsFlipped(false);
    setLearned([]);
  }, [selectedMajor]);

  const currentVocabulary = shuffledVocabulary.length > 0 ? shuffledVocabulary : vocabularyData[selectedMajor];
  const currentWord = currentVocabulary[currentIndex];

  const handleNext = () => {
    if (currentIndex < currentVocabulary.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setIsFlipped(false);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setIsFlipped(false);
    }
  };

  const handleMarkAsLearned = () => {
    if (!learned.includes(currentWord.id)) {
      setLearned([...learned, currentWord.id]);
    }
  };

  const handleMajorChange = (majorId) => {
    setSelectedMajor(majorId);
  };

  const progress = Math.round((learned.length / currentVocabulary.length) * 100);

  return (
    <div className="min-h-screen bg-slate-900 p-4 md:p-8">
      {/* Header */}
      <div className="max-w-6xl mx-auto mb-8">
        <h1 className="text-4xl md:text-5xl font-black gradient-text mb-2">
          📚 Vocabulary Lessons
        </h1>
        <p className="text-slate-300 text-lg">Belajar Bahasa Inggris untuk Dunia Kerja</p>
      </div>

      {/* Major Selection */}
      <div className="max-w-6xl mx-auto mb-8">
        <h2 className="text-2xl font-bold text-white mb-4">Pilih Jurusan Anda</h2>
        <div className="grid grid-cols-3 md:grid-cols-3 gap-3">
          {majors.map((major) => (
            <button
              key={major.id}
              onClick={() => handleMajorChange(major.id)}
              className={`p-4 rounded-xl font-semibold transition-all transform hover:scale-105 ${
                selectedMajor === major.id
                  ? 'bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/30 scale-105 border border-indigo-400'
                  : 'bg-slate-800 text-slate-200 hover:bg-slate-700 border border-slate-600'
              }`}
            >
              <div className="text-3xl mb-2">{major.icon}</div>
              <div className="text-sm">{major.name}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="max-w-6xl mx-auto mb-8">
        <div className="flex justify-between items-center mb-2">
          <span className="text-slate-200 font-semibold">Progress Pembelajaran</span>
          <span className="text-slate-400">{learned.length}/{currentVocabulary.length}</span>
        </div>
        <div className="w-full bg-slate-700 rounded-full h-3">
          <div
            className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 h-3 rounded-full transition-all duration-300 progress-glow"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
        <p className="text-sm text-slate-400 mt-2">{progress}% Selesai</p>
      </div>

      {/* Main Vocabulary Card */}
      <div className="max-w-2xl mx-auto mb-8">
        <VocabularyCard
          word={currentWord}
          isFlipped={isFlipped}
          onFlip={() => setIsFlipped(!isFlipped)}
          isLearned={learned.includes(currentWord.id)}
        />
      </div>

      {/* Controls */}
      <div className="max-w-2xl mx-auto">
        <div className="flex gap-4 mb-6 flex-wrap justify-center">
          <button
            onClick={handlePrevious}
            disabled={currentIndex === 0}
            className="px-6 py-3 bg-slate-700 text-white rounded-xl font-semibold disabled:opacity-30 disabled:cursor-not-allowed hover:bg-slate-600 transition-all border border-slate-600"
          >
            ← Sebelumnya
          </button>
          <button
            onClick={handleMarkAsLearned}
            className={`px-6 py-3 rounded-xl font-semibold transition-all ${
              learned.includes(currentWord.id)
                ? 'bg-green-500 text-white shadow-lg shadow-green-500/30'
                : 'bg-yellow-500 text-slate-900 hover:bg-yellow-400'
            }`}
          >
            {learned.includes(currentWord.id) ? '✓ Sudah Dipelajari' : '📌 Tandai Sudah Dipelajari'}
          </button>
          <button
            onClick={handleNext}
            disabled={currentIndex === currentVocabulary.length - 1}
            className="px-6 py-3 bg-indigo-600 text-white rounded-xl font-semibold disabled:opacity-30 disabled:cursor-not-allowed hover:bg-indigo-500 transition-all"
          >
            Selanjutnya →
          </button>
        </div>

        {/* Word Counter */}
        <div className="text-center text-slate-300">
          <p className="text-lg font-semibold">
            Kata {currentIndex + 1} dari {currentVocabulary.length}
          </p>
        </div>
      </div>
    </div>
  );
}
