import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';
import PeachTree from './components/PeachTree';
import GreetingCard from './components/GreetingCard';
import GreetingCollection from './components/GreetingCollection';
import './App.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

function App() {
  const [currentGreeting, setCurrentGreeting] = useState(null);
  const [showCollection, setShowCollection] = useState(false);
  const [selectedRegion, setSelectedRegion] = useState('all');
  const [dailyGreeting, setDailyGreeting] = useState(null);

  // Fetch daily greeting on mount
  useEffect(() => {
    fetchDailyGreeting();
  }, []);

  const fetchDailyGreeting = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/greetings/daily`);
      setDailyGreeting(response.data);
    } catch (error) {
      console.error('Error fetching daily greeting:', error);
    }
  };

  const fetchRandomGreeting = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/greetings/random`, {
        params: { region: selectedRegion }
      });
      setCurrentGreeting(response.data);
    } catch (error) {
      console.error('Error fetching greeting:', error);
      // Fallback greeting if API fails
      setCurrentGreeting({
        id: 1,
        text: 'Chúc mừng năm mới',
        translation: 'Happy New Year',
        meaning: 'The most common and beloved Tet greeting',
        origin: 'Traditional greeting used throughout Vietnam',
        region: 'all',
        calligraphy: '祝𢜠年𡘯'
      });
    }
  };

  const handleTreeShake = () => {
    fetchRandomGreeting();
  };

  const handleSaveGreeting = () => {
    if (!currentGreeting) return;

    const saved = JSON.parse(localStorage.getItem('tetGreetings') || '[]');
    const exists = saved.some(g => g.id === currentGreeting.id);

    if (!exists) {
      saved.push(currentGreeting);
      localStorage.setItem('tetGreetings', JSON.stringify(saved));
      alert('Đã lưu lời chúc! 💝');
    } else {
      alert('Lời chúc này đã có trong bộ sưu tập!');
    }
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-tet-cream via-tet-lightGold to-tet-peach overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-10 left-10 text-6xl opacity-20"
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        >
          🏮
        </motion.div>
        <motion.div
          className="absolute top-20 right-20 text-6xl opacity-20"
          animate={{ rotate: -360 }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        >
          🐉
        </motion.div>
        <motion.div
          className="absolute bottom-20 left-20 text-6xl opacity-20"
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          🧧
        </motion.div>
        <motion.div
          className="absolute bottom-10 right-10 text-6xl opacity-20"
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 3.5, repeat: Infinity }}
        >
          🎊
        </motion.div>
      </div>

      {/* Header */}
      <header className="relative z-10 pt-8 pb-4">
        <motion.div
          className="text-center"
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-6xl font-bold text-tet-red mb-2 font-vietnamese drop-shadow-lg">
            Lời Chúc Tết
          </h1>
          <p className="text-lg text-tet-darkRed font-semibold">
            Nhận lời chúc may mắn từ cây đào 🌸
          </p>
        </motion.div>

        {/* Top controls */}
        <div className="flex justify-center items-center gap-4 mt-6 px-4">
          {/* Region selector */}
          <select
            value={selectedRegion}
            onChange={(e) => setSelectedRegion(e.target.value)}
            className="px-4 py-2 bg-white border-2 border-tet-gold rounded-full text-tet-darkRed font-semibold shadow-lg cursor-pointer hover:bg-tet-lightGold transition-colors"
          >
            <option value="all">🇻🇳 Cả nước</option>
            <option value="northern">⬆️ Miền Bắc</option>
            <option value="central">↔️ Miền Trung</option>
            <option value="southern">⬇️ Miền Nam</option>
          </select>

          {/* Collection button */}
          <button
            onClick={() => setShowCollection(true)}
            className="px-6 py-2 bg-tet-red text-white rounded-full font-semibold shadow-lg hover:bg-tet-darkRed transition-colors"
          >
            📚 Bộ Sưu Tập
          </button>
        </div>

        {/* Daily greeting banner */}
        {dailyGreeting && (
          <motion.div
            className="mt-6 mx-auto max-w-md px-6"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.5, type: "spring" }}
          >
            <div className="bg-white bg-opacity-80 backdrop-blur-sm rounded-2xl p-4 shadow-xl border-2 border-tet-gold">
              <p className="text-xs text-tet-red font-semibold uppercase tracking-wide mb-1">
                ⭐ Lời chúc hôm nay
              </p>
              <p className="text-lg font-bold text-tet-darkRed">
                {dailyGreeting.text}
              </p>
              <p className="text-sm text-gray-600 italic">
                {dailyGreeting.translation}
              </p>
            </div>
          </motion.div>
        )}
      </header>

      {/* Main tree */}
      <PeachTree onShake={handleTreeShake} />

      {/* Greeting card modal */}
      <AnimatePresence>
        {currentGreeting && (
          <GreetingCard
            greeting={currentGreeting}
            onClose={() => setCurrentGreeting(null)}
            onSave={handleSaveGreeting}
          />
        )}
      </AnimatePresence>

      {/* Collection view */}
      <AnimatePresence>
        {showCollection && (
          <GreetingCollection onClose={() => setShowCollection(false)} />
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="relative z-10 text-center pb-6 px-4">
        <motion.p
          className="text-sm text-gray-600"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          Chúc mừng năm mới - Phát tài phát lộc 🎊
        </motion.p>
      </footer>
    </div>
  );
}

export default App;
