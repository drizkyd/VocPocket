import React, { useState } from 'react';
import { vocabularyData, majors } from '../data/vocabularyData';

export default function QuizGame() {
  const [selectedMajor, setSelectedMajor] = useState('perhotelan');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [gameStarted, setGameStarted] = useState(false);

  const vocabulary = vocabularyData[selectedMajor];
  const currentWord = vocabulary[currentQuestionIndex];

  // Generate random options
  const getOptions = () => {
    const correct = currentWord.meaning;
    const allMeanings = vocabulary.map(v => v.meaning);
    const wrongOptions = allMeanings
      .filter(m => m !== correct)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3);
    
    return [correct, ...wrongOptions].sort(() => Math.random() - 0.5);
  };

  const options = getOptions();

  const handleAnswer = (answer) => {
    setSelectedAnswer(answer);
    setAnswered(true);
    if (answer === currentWord.meaning) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    if (currentQuestionIndex < vocabulary.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setAnswered(false);
      setSelectedAnswer(null);
    } else {
      // Quiz finished
      setGameStarted(false);
    }
  };

  const handleStartQuiz = () => {
    setGameStarted(true);
    setCurrentQuestionIndex(0);
    setScore(0);
    setAnswered(false);
    setSelectedAnswer(null);
  };

  const handleChangeMajor = (majorId) => {
    setSelectedMajor(majorId);
    setGameStarted(false);
    setCurrentQuestionIndex(0);
    setScore(0);
    setAnswered(false);
    setSelectedAnswer(null);
  };

  if (!gameStarted) {
    return (
      <div className="min-h-screen bg-slate-900 p-4 md:p-8">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-black gradient-text mb-2 text-center">
            🎮 Quiz Game
          </h1>
          <p className="text-slate-300 text-lg text-center mb-8">
            Uji kemampuan Anda dengan menjawab pertanyaan
          </p>

          <div className="max-w-2xl mx-auto mb-8">
            <h2 className="text-2xl font-bold text-white mb-4">Pilih Jurusan</h2>
            <div className="grid grid-cols-3 md:grid-cols-3 gap-3">
              {majors.map((major) => (
                <button
                  key={major.id}
                  onClick={() => handleChangeMajor(major.id)}
                  className={`p-4 rounded-xl font-semibold transition-all transform hover:scale-105 ${
                    selectedMajor === major.id
                      ? 'bg-gradient-to-br from-purple-500 to-pink-600 text-white shadow-lg shadow-purple-500/30 scale-105 border border-purple-400'
                      : 'bg-slate-800 text-slate-200 hover:bg-slate-700 border border-slate-600'
                  }`}
                >
                  <div className="text-3xl mb-2">{major.icon}</div>
                  <div className="text-sm">{major.name}</div>
                </button>
              ))}
            </div>
          </div>

          <div className="text-center">
            <button
              onClick={handleStartQuiz}
              className="px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-600 text-white rounded-2xl font-black text-xl hover:shadow-xl hover:shadow-purple-500/30 transition-all transform hover:scale-110"
            >
              Mulai Quiz 🚀
            </button>
          </div>
        </div>
      </div>
    );
  }

  const isCorrect = selectedAnswer === currentWord.meaning;
  const progress = Math.round(((currentQuestionIndex + 1) / vocabulary.length) * 100);

  return (
    <div className="min-h-screen bg-slate-900 p-4 md:p-8">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold text-white">Pertanyaan {currentQuestionIndex + 1}/{vocabulary.length}</h2>
            <div className="text-2xl font-black text-purple-400">Skor: {score}</div>
          </div>
          <div className="w-full bg-slate-700 rounded-full h-3">
            <div
              className="bg-gradient-to-r from-purple-500 to-pink-500 h-3 rounded-full transition-all duration-300 progress-glow"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        {/* Question Card */}
        <div className="bg-slate-800 rounded-2xl shadow-xl p-8 mb-8 border border-slate-700">
          <div className="text-center mb-8">
            <div className="text-7xl mb-4 animate-float">{currentWord.image}</div>
            <h3 className="text-3xl font-black text-white mb-2">{currentWord.word}</h3>
            <p className="text-xl text-slate-400 italic">{currentWord.pronunciation}</p>
          </div>

          <h4 className="text-xl font-bold text-white mb-6 text-center">
            Apa arti dari kata ini?
          </h4>

          {/* Answer Options */}
          <div className="space-y-3">
            {options.map((option, index) => (
              <button
                key={index}
                onClick={() => !answered && handleAnswer(option)}
                disabled={answered}
                className={`w-full p-4 rounded-xl font-semibold text-lg transition-all transform ${
                  !answered
                    ? 'bg-slate-700 hover:bg-slate-600 cursor-pointer hover:scale-105 text-slate-200 border border-slate-600 hover:border-purple-500'
                    : selectedAnswer === option
                    ? isCorrect
                      ? 'bg-green-500 text-white scale-105 shadow-lg shadow-green-500/30'
                      : 'bg-red-500 text-white shadow-lg shadow-red-500/30'
                    : option === currentWord.meaning
                    ? 'bg-green-500 text-white'
                    : 'bg-slate-700 text-slate-400 border border-slate-600'
                }`}
              >
                {option}
                {answered && selectedAnswer === option && (
                  <span className="ml-2">{isCorrect ? '✓' : '✗'}</span>
                )}
              </button>
            ))}
          </div>

          {/* Feedback */}
          {answered && (
            <div className={`mt-6 p-4 rounded-xl ${isCorrect ? 'bg-green-500/20 border border-green-500/30' : 'bg-red-500/20 border border-red-500/30'}`}>
              <p className={`font-bold text-lg ${isCorrect ? 'text-green-400' : 'text-red-400'}`}>
                {isCorrect ? '✓ Benar!' : '✗ Salah!'}
              </p>
              <p className="text-slate-300 mt-2">
                Arti yang benar: <strong className="text-white">{currentWord.meaning}</strong>
              </p>
              <p className="text-slate-400 mt-2 italic">
                Contoh: "{currentWord.exampleSentence}"
              </p>
            </div>
          )}
        </div>

        {/* Navigation */}
        {answered && (
          <div className="text-center">
            <button
              onClick={handleNext}
              className="px-8 py-3 bg-gradient-to-r from-purple-500 to-pink-600 text-white rounded-2xl font-black text-lg hover:shadow-xl hover:shadow-purple-500/30 transition-all transform hover:scale-105"
            >
              {currentQuestionIndex === vocabulary.length - 1 ? 'Selesai' : 'Selanjutnya →'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
