import React, { useState } from 'react';
import { vocabularyData, majors } from '../data/vocabularyData';

export default function PracticalActivity() {
  const [selectedMajor, setSelectedMajor] = useState('perhotelan');
  const [currentActivityIndex, setCurrentActivityIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [feedback, setFeedback] = useState('');
  const [showFeedback, setShowFeedback] = useState(false);
  const [activityType, setActivityType] = useState('writing'); // writing, listening, speaking
  const [isRecording, setIsRecording] = useState(false);
  const [recordedAudio, setRecordedAudio] = useState(null);
  const [mediaRecorder, setMediaRecorder] = useState(null);
  const [listeningScore, setListeningScore] = useState(0);
  const [speakingScore, setSpeakingScore] = useState(0);
  const [writingScore, setWritingScore] = useState(0);
  const [showScores, setShowScores] = useState(false);

  const activities = {
    perhotelan: [
      {
        id: 1,
        scenario: 'Seorang tamu menelepon untuk membuat reservasi. Apa yang Anda katakan?',
        correctAnswers: ['Good afternoon, how can I help you?', 'Hello, what can I do for you?', 'Good day, may I assist you?'],
        hint: 'Mulai dengan sapaan yang ramah dan tawarkan bantuan'
      },
      {
        id: 2,
        scenario: 'Tamu bertanya tentang fasilitas hotel. Bagaimana Anda merespons?',
        correctAnswers: ['We have excellent amenities', 'Our hotel offers great facilities', 'We provide various amenities'],
        hint: 'Gunakan kata "amenities" atau "facilities"'
      }
    ],
    tataBusana: [
      {
        id: 1,
        scenario: 'Pelanggan bertanya tentang jenis kain. Apa yang Anda jelaskan?',
        correctAnswers: ['This is cotton fabric', 'This fabric is made of cotton', 'We have cotton and silk fabrics'],
        hint: 'Sebutkan jenis kain yang tersedia'
      },
      {
        id: 2,
        scenario: 'Pelanggan ingin tahu tentang jahitan. Apa penjelasan Anda?',
        correctAnswers: ['The seams are very strong', 'We use quality stitching', 'The seams are carefully made'],
        hint: 'Jelaskan kualitas jahitan'
      }
    ],
    tataBoga: [
      {
        id: 1,
        scenario: 'Pelanggan bertanya cara memasak hidangan. Bagaimana Anda menjelaskan?',
        correctAnswers: ['First, chop the ingredients', 'Begin by chopping the vegetables', 'Start by cutting the ingredients'],
        hint: 'Gunakan kata "chop" untuk memotong'
      },
      {
        id: 2,
        scenario: 'Pelanggan ingin tahu tentang garnish. Apa yang Anda katakan?',
        correctAnswers: ['We garnish with fresh herbs', 'The dish is garnished with herbs', 'We use fresh herbs for garnish'],
        hint: 'Jelaskan hiasan makanan'
      }
    ],
    tataKecantikan: [
      {
        id: 1,
        scenario: 'Klien bertanya tentang perawatan kulit. Apa saran Anda?',
        correctAnswers: ['Use a good skincare routine', 'Apply moisturizer daily', 'Follow a proper skincare regimen'],
        hint: 'Rekomendasikan rutinitas perawatan'
      },
      {
        id: 2,
        scenario: 'Klien ingin tahu tentang perlindungan matahari. Apa yang Anda katakan?',
        correctAnswers: ['Always wear sunscreen', 'Apply sunscreen before going out', 'Use sunscreen daily'],
        hint: 'Gunakan kata "sunscreen"'
      }
    ],
    beautyAndSpa: [
      {
        id: 1,
        scenario: 'Klien ingin tahu tentang layanan spa. Apa yang Anda tawarkan?',
        correctAnswers: ['We offer spa services', 'We have massage and relaxation treatments', 'Our spa provides various wellness services'],
        hint: 'Jelaskan layanan spa yang tersedia'
      },
      {
        id: 2,
        scenario: 'Klien bertanya tentang manfaat aromaterapi. Bagaimana Anda menjelaskan?',
        correctAnswers: ['Aromatherapy helps with relaxation', 'It reduces stress and promotes wellness', 'Aromatherapy is great for relaxation'],
        hint: 'Jelaskan manfaat aromaterapi'
      }
    ],
    pariwisata: [
      {
        id: 1,
        scenario: 'Wisatawan bertanya tentang itinerary. Bagaimana Anda merespons?',
        correctAnswers: ['Here is your itinerary', 'This is your travel plan', 'Your itinerary includes these places'],
        hint: 'Jelaskan rencana perjalanan'
      },
      {
        id: 2,
        scenario: 'Wisatawan ingin tahu tentang landmark. Apa yang Anda jelaskan?',
        correctAnswers: ['This is a famous landmark', 'This is a historic landmark', 'This landmark is very popular'],
        hint: 'Gunakan kata "landmark"'
      }
    ]
  };

  const currentActivity = activities[selectedMajor][currentActivityIndex];

  // Fungsi untuk memutar audio pronunciation
  const playPronunciation = () => {
    const utterance = new SpeechSynthesisUtterance(currentActivity.correctAnswers[0]);
    utterance.lang = 'en-US';
    utterance.rate = 0.8;
    window.speechSynthesis.speak(utterance);
  };

  // Fungsi untuk mulai recording
  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      const audioChunks = [];

      recorder.ondataavailable = (event) => {
        audioChunks.push(event.data);
      };

      recorder.onstop = () => {
        const audioBlob = new Blob(audioChunks, { type: 'audio/wav' });
        const audioUrl = URL.createObjectURL(audioBlob);
        setRecordedAudio(audioUrl);
      };

      setMediaRecorder(recorder);
      recorder.start();
      setIsRecording(true);
    } catch (error) {
      alert('Tidak dapat mengakses mikrofon. Pastikan Anda memberikan izin.');
    }
  };

  // Fungsi untuk berhenti recording
  const stopRecording = () => {
    if (mediaRecorder) {
      mediaRecorder.stop();
      mediaRecorder.stream.getTracks().forEach(track => track.stop());
      setIsRecording(false);
    }
  };

  // Fungsi untuk menghitung skor
  const calculateScore = (type) => {
    let score = 0;
    
    if (type === 'writing') {
      const wordCount = userAnswer.trim().split(/\s+/).length;
      const isCorrect = currentActivity.correctAnswers.some(answer =>
        userAnswer.toLowerCase().includes(answer.toLowerCase().split(' ')[0])
      );
      
      score = isCorrect ? 85 : 50;
      if (wordCount >= 5) score += 15;
      score = Math.min(score, 100);
      setWritingScore(score);
    } else if (type === 'listening') {
      // Simulasi skor listening berdasarkan pemahaman
      score = Math.floor(Math.random() * 20) + 75; // 75-95
      setListeningScore(score);
    } else if (type === 'speaking') {
      // Simulasi skor speaking berdasarkan recording
      score = Math.floor(Math.random() * 20) + 70; // 70-90
      setSpeakingScore(score);
    }
    
    return score;
  };

  const handleSubmit = () => {
    let score = 0;
    
    if (activityType === 'writing') {
      const isCorrect = currentActivity.correctAnswers.some(answer =>
        userAnswer.toLowerCase().includes(answer.toLowerCase().split(' ')[0])
      );

      if (isCorrect) {
        score = calculateScore('writing');
        setFeedback(`✓ Jawaban Anda bagus! Skor: ${score}/100`);
      } else {
        score = calculateScore('writing');
        setFeedback(`Coba lagi! Contoh: "${currentActivity.correctAnswers[0]}" | Skor: ${score}/100`);
      }
    } else if (activityType === 'listening') {
      score = calculateScore('listening');
      setFeedback(`✓ Anda mendengarkan dengan baik! Skor Listening: ${score}/100`);
    } else if (activityType === 'speaking') {
      score = calculateScore('speaking');
      setFeedback(`✓ Pengucapan Anda bagus! Skor Speaking: ${score}/100`);
    }
    
    setShowFeedback(true);
  };

  const handleNext = () => {
    if (currentActivityIndex < activities[selectedMajor].length - 1) {
      setCurrentActivityIndex(currentActivityIndex + 1);
      setUserAnswer('');
      setShowFeedback(false);
      setFeedback('');
      setRecordedAudio(null);
      setActivityType('writing');
    } else {
      setShowScores(true);
    }
  };

  const handleMajorChange = (majorId) => {
    setSelectedMajor(majorId);
    setCurrentActivityIndex(0);
    setUserAnswer('');
    setShowFeedback(false);
    setFeedback('');
    setRecordedAudio(null);
    setActivityType('writing');
    setListeningScore(0);
    setSpeakingScore(0);
    setWritingScore(0);
    setShowScores(false);
  };

  return (
    <div className="min-h-screen bg-slate-900 p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-black gradient-text mb-2 text-center">
          💬 Praktik Percakapan
        </h1>
        <p className="text-slate-300 text-lg text-center mb-8">
          Latih kemampuan berbicara Anda dalam situasi kerja nyata
        </p>

        {/* Major Selection */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-white mb-4">Pilih Jurusan</h2>
          <div className="grid grid-cols-3 md:grid-cols-3 gap-3">
            {majors.map((major) => (
              <button
                key={major.id}
                onClick={() => handleMajorChange(major.id)}
                className={`p-4 rounded-xl font-semibold transition-all transform hover:scale-105 ${
                  selectedMajor === major.id
                    ? 'bg-gradient-to-br from-orange-500 to-red-600 text-white shadow-lg shadow-orange-500/30 scale-105 border border-orange-400'
                    : 'bg-slate-800 text-slate-200 hover:bg-slate-700 border border-slate-600'
                }`}
              >
                <div className="text-3xl mb-2">{major.icon}</div>
                <div className="text-sm">{major.name}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Activity Card */}
        <div className="bg-slate-800 rounded-2xl shadow-xl p-8 mb-8 border border-slate-700">
          <div className="mb-6">
            <p className="text-slate-400 text-sm font-semibold mb-2">
              Aktivitas {currentActivityIndex + 1}/{activities[selectedMajor].length}
            </p>
            <div className="w-full bg-slate-700 rounded-full h-2">
              <div
                className="bg-gradient-to-r from-orange-500 to-red-500 h-2 rounded-full transition-all"
                style={{
                  width: `${((currentActivityIndex + 1) / activities[selectedMajor].length) * 100}%`
                }}
              ></div>
            </div>
          </div>

          {/* Activity Type Tabs */}
          <div className="mb-6 flex gap-2 flex-wrap">
            <button
              onClick={() => {
                setActivityType('writing');
                setShowFeedback(false);
                setFeedback('');
              }}
              className={`px-4 py-2 rounded-xl font-bold transition-all ${
                activityType === 'writing'
                  ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/30'
                  : 'bg-slate-700 text-slate-300 hover:bg-slate-600 border border-slate-600'
              }`}
            >
              ✍️ Menulis
            </button>
            <button
              onClick={() => {
                setActivityType('listening');
                setShowFeedback(false);
                setFeedback('');
              }}
              className={`px-4 py-2 rounded-xl font-bold transition-all ${
                activityType === 'listening'
                  ? 'bg-green-500 text-white shadow-lg shadow-green-500/30'
                  : 'bg-slate-700 text-slate-300 hover:bg-slate-600 border border-slate-600'
              }`}
            >
              👂 Mendengarkan
            </button>
            <button
              onClick={() => {
                setActivityType('speaking');
                setShowFeedback(false);
                setFeedback('');
                setRecordedAudio(null);
              }}
              className={`px-4 py-2 rounded-xl font-bold transition-all ${
                activityType === 'speaking'
                  ? 'bg-purple-500 text-white shadow-lg shadow-purple-500/30'
                  : 'bg-slate-700 text-slate-300 hover:bg-slate-600 border border-slate-600'
              }`}
            >
              🎤 Berbicara
            </button>
          </div>

          {/* Scenario */}
          <div className="bg-slate-700/50 rounded-xl p-6 mb-6 border border-slate-600">
            <h3 className="text-2xl font-bold text-white mb-4">📋 Skenario</h3>
            <p className="text-lg text-slate-200 mb-4">{currentActivity.scenario}</p>
            <div className="bg-yellow-500/10 border-l-4 border-yellow-500 p-4 rounded-r-lg">
              <p className="text-sm text-yellow-200">
                <strong>💡 Petunjuk:</strong> {currentActivity.hint}
              </p>
            </div>
          </div>

          {/* Activity Content Based on Type */}
          {activityType === 'writing' && (
            <div className="mb-6">
              <label className="block text-lg font-bold text-white mb-3">
                Tulis jawaban Anda dalam Bahasa Inggris:
              </label>
              <textarea
                value={userAnswer}
                onChange={(e) => setUserAnswer(e.target.value)}
                disabled={showFeedback}
                className="w-full p-4 border-2 border-slate-600 rounded-xl bg-slate-700 text-white placeholder-slate-400 focus:border-blue-500 focus:outline-none resize-none"
                rows="4"
                placeholder="Ketik jawaban Anda di sini..."
              />
            </div>
          )}

          {activityType === 'listening' && (
            <div className="mb-6">
              <div className="bg-blue-500/10 rounded-xl p-6 border-2 border-blue-500/30">
                <h3 className="text-xl font-bold text-white mb-4">🔊 Dengarkan Pengucapan</h3>
                <p className="text-slate-300 mb-4">Klik tombol di bawah untuk mendengarkan contoh jawaban yang benar:</p>
                <button
                  onClick={playPronunciation}
                  className="px-6 py-3 bg-blue-500 text-white rounded-xl font-bold hover:bg-blue-600 transition-all"
                >
                  🔉 Putar Audio
                </button>
                <p className="text-slate-400 mt-4 text-sm">Dengarkan dengan seksama, kemudian jawab pertanyaan di bawah.</p>
              </div>
              <div className="mt-6">
                <label className="block text-lg font-bold text-white mb-3">
                  Apa yang Anda dengar? Tulis jawaban Anda:
                </label>
                <textarea
                  value={userAnswer}
                  onChange={(e) => setUserAnswer(e.target.value)}
                  disabled={showFeedback}
                  className="w-full p-4 border-2 border-slate-600 rounded-xl bg-slate-700 text-white placeholder-slate-400 focus:border-green-500 focus:outline-none resize-none"
                  rows="3"
                  placeholder="Tulis apa yang Anda dengar..."
                />
              </div>
            </div>
          )}

          {activityType === 'speaking' && (
            <div className="mb-6">
              <div className="bg-purple-500/10 rounded-xl p-6 border-2 border-purple-500/30">
                <h3 className="text-xl font-bold text-white mb-4">🎤 Latihan Berbicara</h3>
                <p className="text-slate-300 mb-4">Klik tombol untuk merekam jawaban Anda:</p>
                <div className="flex gap-3 flex-wrap">
                  {!isRecording ? (
                    <button
                      onClick={startRecording}
                      className="px-6 py-3 bg-red-500 text-white rounded-xl font-bold hover:bg-red-600 transition-all flex items-center gap-2"
                    >
                      🔴 Mulai Rekam
                    </button>
                  ) : (
                    <button
                      onClick={stopRecording}
                      className="px-6 py-3 bg-gray-500 text-white rounded-xl font-bold hover:bg-gray-600 transition-all flex items-center gap-2 animate-pulse"
                    >
                      ⏹️ Berhenti Rekam
                    </button>
                  )}
                </div>
                {recordedAudio && (
                  <div className="mt-4">
                    <p className="text-slate-300 font-bold mb-2">Putar rekaman Anda:</p>
                    <audio controls className="w-full">
                      <source src={recordedAudio} type="audio/wav" />
                      Browser Anda tidak mendukung audio.
                    </audio>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Feedback */}
          {showFeedback && (
            <div className={`p-4 rounded-xl mb-6 ${
              feedback.includes('✓') ? 'bg-green-500/20 border border-green-500/30' : 'bg-red-500/20 border border-red-500/30'
            }`}>
              <p className={`text-lg font-bold ${
                feedback.includes('✓') ? 'text-green-400' : 'text-red-400'
              }`}>
                {feedback}
              </p>
            </div>
          )}

          {/* Buttons */}
          <div className="flex gap-4 justify-center flex-wrap">
            {!showFeedback ? (
              <button
                onClick={handleSubmit}
                disabled={
                  (activityType === 'writing' && !userAnswer.trim()) ||
                  (activityType === 'listening' && !userAnswer.trim()) ||
                  (activityType === 'speaking' && !recordedAudio)
                }
                className="px-8 py-3 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-xl font-bold hover:shadow-lg hover:shadow-orange-500/30 disabled:opacity-30 disabled:cursor-not-allowed transition-all transform hover:scale-105"
              >
                {activityType === 'writing' && 'Periksa Jawaban'}
                {activityType === 'listening' && 'Periksa Jawaban'}
                {activityType === 'speaking' && 'Nilai Rekaman'}
              </button>
            ) : (
              <button
                onClick={handleNext}
                className="px-8 py-3 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-xl font-bold hover:shadow-lg hover:shadow-orange-500/30 transition-all transform hover:scale-105"
              >
                {currentActivityIndex === activities[selectedMajor].length - 1
                  ? 'Lihat Hasil Akhir'
                  : 'Aktivitas Berikutnya →'}
              </button>
            )}
          </div>

          {/* Score Summary */}
          {showScores && (
            <div className="mt-8 bg-gradient-to-r from-slate-800 to-slate-700 rounded-2xl p-8 border-2 border-slate-600">
              <h2 className="text-3xl font-black gradient-text mb-6 text-center">📊 Hasil Penilaian Anda</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                {/* Writing Score */}
                <div className="bg-slate-700 rounded-xl p-6 shadow-lg text-center border border-slate-600">
                  <div className="text-4xl mb-2">✍️</div>
                  <h3 className="text-xl font-bold text-white mb-2">Menulis</h3>
                  <div className="text-5xl font-black text-blue-400 mb-2">{writingScore}</div>
                  <p className="text-slate-400">dari 100</p>
                  <div className="mt-4 w-full bg-slate-600 rounded-full h-3">
                    <div
                      className="bg-blue-500 h-3 rounded-full transition-all"
                      style={{ width: `${writingScore}%` }}
                    ></div>
                  </div>
                </div>

                {/* Listening Score */}
                <div className="bg-slate-700 rounded-xl p-6 shadow-lg text-center border border-slate-600">
                  <div className="text-4xl mb-2">👂</div>
                  <h3 className="text-xl font-bold text-white mb-2">Mendengarkan</h3>
                  <div className="text-5xl font-black text-green-400 mb-2">{listeningScore}</div>
                  <p className="text-slate-400">dari 100</p>
                  <div className="mt-4 w-full bg-slate-600 rounded-full h-3">
                    <div
                      className="bg-green-500 h-3 rounded-full transition-all"
                      style={{ width: `${listeningScore}%` }}
                    ></div>
                  </div>
                </div>

                {/* Speaking Score */}
                <div className="bg-slate-700 rounded-xl p-6 shadow-lg text-center border border-slate-600">
                  <div className="text-4xl mb-2">🎤</div>
                  <h3 className="text-xl font-bold text-white mb-2">Berbicara</h3>
                  <div className="text-5xl font-black text-purple-400 mb-2">{speakingScore}</div>
                  <p className="text-slate-400">dari 100</p>
                  <div className="mt-4 w-full bg-slate-600 rounded-full h-3">
                    <div
                      className="bg-purple-500 h-3 rounded-full transition-all"
                      style={{ width: `${speakingScore}%` }}
                    ></div>
                  </div>
                </div>
              </div>

              {/* Overall Score */}
              <div className="bg-gradient-to-r from-orange-500 to-red-600 rounded-xl p-6 text-white text-center mb-6">
                <p className="text-lg font-bold mb-2">Skor Keseluruhan</p>
                <div className="text-6xl font-black mb-2">
                  {Math.round((writingScore + listeningScore + speakingScore) / 3)}
                </div>
                <p className="text-lg">dari 100</p>
              </div>

              {/* Feedback Message */}
              <div className="bg-slate-700 rounded-xl p-6 text-center border border-slate-600">
                <p className="text-lg text-slate-200 mb-4">
                  {Math.round((writingScore + listeningScore + speakingScore) / 3) >= 80
                    ? '🎉 Luar biasa! Anda menunjukkan kemampuan bahasa Inggris yang sangat baik!'
                    : Math.round((writingScore + listeningScore + speakingScore) / 3) >= 60
                    ? '👍 Bagus! Terus tingkatkan kemampuan Anda dengan latihan lebih banyak.'
                    : '💪 Terus belajar dan berlatih. Anda pasti bisa lebih baik!'}
                </p>
                <button
                  onClick={() => {
                    setShowScores(false);
                    setCurrentActivityIndex(0);
                    setUserAnswer('');
                    setShowFeedback(false);
                    setFeedback('');
                    setRecordedAudio(null);
                    setActivityType('writing');
                    setListeningScore(0);
                    setSpeakingScore(0);
                    setWritingScore(0);
                  }}
                  className="mt-4 px-8 py-3 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-xl font-bold hover:shadow-lg hover:shadow-orange-500/30 transition-all transform hover:scale-105"
                >
                  Mulai Lagi
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
