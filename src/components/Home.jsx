import React from 'react';
import { majors } from '../data/vocabularyData';

const acronymData = [
  { letter: 'V', full: 'Vocabulary Mapping', icon: '🗺️', color: 'from-yellow-400 to-orange-500', desc: 'Pemetaan kosakata sesuai jurusan dan dunia kerja' },
  { letter: 'O', full: 'Online Digital Flashcard', icon: '🃏', color: 'from-blue-400 to-cyan-500', desc: 'Kartu digital interaktif untuk hafalan efektif' },
  { letter: 'C', full: 'Contextual Interactive Quizzes', icon: '🧠', color: 'from-purple-400 to-pink-500', desc: 'Quiz kontekstual berdasarkan situasi kerja nyata' },
  { letter: 'P', full: 'Practice Listening & Speaking', icon: '🎧', color: 'from-green-400 to-emerald-500', desc: 'Latihan mendengar dan berbicara aktif' },
  { letter: 'O', full: "On-the-Job Role-Play", icon: '🎭', color: 'from-red-400 to-rose-500', desc: 'Simulasi peran di tempat kerja sesungguhnya' },
  { letter: 'C', full: 'Creative Storytelling', icon: '📖', color: 'from-indigo-400 to-violet-500', desc: 'Bercerita kreatif dalam bahasa Inggris' },
  { letter: 'K', full: 'Knowledge Sharing', icon: '🤝', color: 'from-teal-400 to-cyan-500', desc: 'Berbagi pengetahuan antar sesama siswa' },
  { letter: 'E', full: 'Evaluation Task & Transfer Replication', icon: '📊', color: 'from-amber-400 to-yellow-500', desc: 'Evaluasi dan replikasi pembelajaran ke dunia kerja' },
];

const features = [
  {
    icon: '📚',
    title: 'Vocabulary Lessons',
    description: 'Pelajari kosakata dengan flip card interaktif, audio pronunciation, arti, dan contoh kalimat.',
    color: 'from-blue-500 to-indigo-600',
    page: 'vocabulary',
  },
  {
    icon: '🎮',
    title: 'Quiz Game',
    description: 'Uji pemahamanmu dengan quiz interaktif yang menyenangkan dan dapatkan skor tertinggi!',
    color: 'from-purple-500 to-pink-600',
    page: 'quiz',
  },
  {
    icon: '💬',
    title: 'Practical Activities',
    description: 'Latih kemampuan berbicara dengan skenario situasi kerja nyata sesuai jurusanmu.',
    color: 'from-orange-500 to-red-600',
    page: 'practice',
  },
];

const stats = [
  { icon: '📝', value: '50+', label: 'Kosakata' },
  { icon: '🏨', value: '5', label: 'Jurusan' },
  { icon: '🎯', value: '100+', label: 'Soal Quiz' },
  { icon: '💼', value: '20+', label: 'Skenario Kerja' },
];

export default function Home({ onNavigate }) {
  return (
    <div className="min-h-screen bg-slate-900 relative overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-indigo-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-40 right-20 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
        <div className="absolute bottom-20 left-1/3 w-80 h-80 bg-pink-500/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
      </div>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-purple-700 to-pink-600"></div>
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-10 left-10 text-6xl animate-float">📖</div>
          <div className="absolute top-20 right-20 text-5xl animate-float" style={{animationDelay: '0.5s'}}>✈️</div>
          <div className="absolute bottom-10 left-1/4 text-5xl animate-float" style={{animationDelay: '1s'}}>🏨</div>
          <div className="absolute bottom-20 right-1/4 text-4xl animate-float" style={{animationDelay: '1.5s'}}>👗</div>
          <div className="absolute top-1/2 left-10 text-4xl animate-float" style={{animationDelay: '2s'}}>🍳</div>
          <div className="absolute top-1/2 right-10 text-4xl animate-float" style={{animationDelay: '2.5s'}}>💄</div>
        </div>
        <div className="relative z-10 max-w-6xl mx-auto px-4 py-20 md:py-32 text-center">
          <div className="text-8xl mb-6 animate-float">🎯</div>
          <h1 className="text-5xl md:text-8xl font-black mb-4 gradient-text logo-glow tracking-tight">
            VocPOCKET
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-3 font-bold">
            🚀 Media Ajar Interaktif Bahasa Inggris untuk SMK
          </p>
          <p className="text-lg text-yellow-200 mb-8 max-w-3xl mx-auto font-semibold">
            ✨ Kuasai English untuk dunia kerja dengan cara yang seru, interaktif, dan relevan dengan jurusanmu!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => onNavigate('vocabulary')}
              className="px-8 py-4 bg-yellow-400 text-slate-900 rounded-2xl font-black text-lg hover:bg-yellow-300 transition-all transform hover:scale-110 shadow-2xl shadow-yellow-400/30 hover:shadow-yellow-400/50"
            >
              📚 Mulai Belajar
            </button>
            <button
              onClick={() => onNavigate('quiz')}
              className="px-8 py-4 bg-green-400 text-slate-900 rounded-2xl font-black text-lg hover:bg-green-300 transition-all transform hover:scale-110 shadow-2xl shadow-green-400/30 hover:shadow-green-400/50"
            >
              🎮 Main Quiz
            </button>
            <button
              onClick={() => onNavigate('practice')}
              className="px-8 py-4 bg-pink-400 text-slate-900 rounded-2xl font-black text-lg hover:bg-pink-300 transition-all transform hover:scale-110 shadow-2xl shadow-pink-400/30 hover:shadow-pink-400/50"
            >
              💬 Latihan Praktik
            </button>
          </div>
        </div>
      </section>

      {/* VocPOCKET Acronym Section */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-black gradient-text mb-4">Apa itu VocPOCKET?</h2>
          <p className="text-lg text-slate-300 max-w-2xl mx-auto">
            Setiap huruf dalam <span className="text-yellow-400 font-bold">VocPOCKET</span> merepresentasikan metode pembelajaran yang terintegrasi
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {acronymData.map((item, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-slate-800 to-slate-700 rounded-2xl p-5 border border-slate-600 hover:border-indigo-500 transition-all duration-300 transform hover:scale-105 hover:shadow-xl hover:shadow-indigo-500/20 group"
            >
              <div className="flex items-center gap-3 mb-3">
                <span className={`text-4xl font-black bg-gradient-to-r ${item.color} bg-clip-text text-transparent`}>
                  {item.letter}
                </span>
                <span className="text-2xl group-hover:scale-125 transition-transform">{item.icon}</span>
              </div>
              <h3 className="font-bold text-white text-sm mb-1">{item.full}</h3>
              <p className="text-slate-400 text-xs">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="relative z-10 max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-4xl font-black text-center gradient-text mb-4">Fitur Unggulan</h2>
        <p className="text-center text-slate-300 mb-12 text-lg">3 cara seru untuk menguasai English vokasi</p>
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              onClick={() => onNavigate(feature.page)}
              className={`relative bg-gradient-to-br ${feature.color} rounded-3xl p-8 cursor-pointer transform hover:scale-105 transition-all duration-300 shadow-2xl group overflow-hidden`}
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full -ml-12 -mb-12"></div>
              <div className="relative z-10">
                <div className="text-6xl mb-4 group-hover:scale-125 transition-transform duration-300">{feature.icon}</div>
                <h3 className="text-2xl font-black text-white mb-3">{feature.title}</h3>
                <p className="text-white/90 text-sm leading-relaxed">{feature.description}</p>
                <div className="mt-6 inline-block px-6 py-2 bg-white/20 rounded-xl text-white font-bold group-hover:bg-white/30 transition-colors">
                  Mulai →
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Majors Section */}
      <section className="relative z-10 max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-4xl font-black text-center gradient-text mb-4">Pilih Jurusanmu</h2>
        <p className="text-center text-slate-300 mb-12 text-lg">5 jurusan SMK dengan materi English yang relevan</p>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {majors.map((major) => (
            <div
              key={major.id}
              onClick={() => onNavigate('vocabulary')}
              className="bg-gradient-to-br from-slate-800 to-slate-700 rounded-2xl p-6 text-center cursor-pointer transform hover:scale-110 transition-all duration-300 border-2 border-slate-600 hover:border-indigo-500 shadow-lg hover:shadow-indigo-500/30 group"
            >
              <div className="text-5xl mb-3 group-hover:scale-125 transition-transform">{major.icon}</div>
              <div className="text-white font-bold text-sm">{major.name}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative z-10 max-w-4xl mx-auto px-4 py-16">
        <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 rounded-3xl p-10 shadow-2xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, index) => (
              <div key={index}>
                <div className="text-4xl mb-2">{stat.icon}</div>
                <div className="text-3xl font-black text-white">{stat.value}</div>
                <div className="text-white/80 text-sm font-semibold">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 max-w-4xl mx-auto px-4 py-16 text-center">
        <h2 className="text-4xl font-black gradient-text mb-6">Siap Belajar? 🚀</h2>
        <p className="text-xl text-slate-300 mb-8">Mulai perjalanan English-mu sekarang dan jadi vokasi yang siap kerja global!</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => onNavigate('vocabulary')}
            className="px-10 py-5 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-2xl font-black text-xl hover:from-blue-400 hover:to-indigo-500 transition-all transform hover:scale-110 shadow-2xl shadow-blue-500/30"
          >
            📚 Belajar Vocabulary
          </button>
          <button
            onClick={() => onNavigate('quiz')}
            className="px-10 py-5 bg-gradient-to-r from-purple-500 to-pink-600 text-white rounded-2xl font-black text-xl hover:from-purple-400 hover:to-pink-500 transition-all transform hover:scale-110 shadow-2xl shadow-purple-500/30"
          >
            🎮 Main Quiz
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 bg-slate-800/50 border-t border-slate-700 py-10">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <div className="text-4xl mb-3 animate-float">🎯</div>
          <div className="text-2xl font-black gradient-text mb-2">VocPOCKET</div>
          <p className="text-slate-400 text-sm mb-2">Media Ajar Interaktif Bahasa Inggris untuk SMK</p>
          <p className="text-slate-500 text-xs">© 2026 VocPOCKET • Dibuat oleh tim VocPOCKET untuk siswa SMK Indonesia</p>
        </div>
      </footer>
    </div>
  );
}
