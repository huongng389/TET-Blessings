import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

const GreetingCollection = ({ onClose }) => {
  const [savedGreetings, setSavedGreetings] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('tetGreetings') || '[]');
    setSavedGreetings(saved);
  }, []);

  const removeGreeting = (id) => {
    const updated = savedGreetings.filter(g => g.id !== id);
    setSavedGreetings(updated);
    localStorage.setItem('tetGreetings', JSON.stringify(updated));
  };

  return (
    <motion.div
      className="fixed inset-0 z-50 bg-gradient-to-br from-tet-cream via-tet-lightGold to-tet-peach overflow-y-auto"
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '100%' }}
      transition={{ type: 'spring', damping: 25 }}
    >
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-4xl font-bold text-tet-red font-vietnamese">
            🏮 Bộ Sưu Tập Lời Chúc
          </h1>
          <button
            onClick={onClose}
            className="w-10 h-10 flex items-center justify-center bg-tet-red text-white rounded-full hover:bg-tet-darkRed transition-colors"
          >
            ✕
          </button>
        </div>

        {/* Collection Grid */}
        {savedGreetings.length === 0 ? (
          <motion.div
            className="text-center py-20"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="text-6xl mb-4">🌸</div>
            <p className="text-xl text-gray-600">
              Chưa có lời chúc nào được lưu
            </p>
            <p className="text-gray-500 mt-2">
              Chạm vào cây đào để nhận lời chúc đầu tiên!
            </p>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {savedGreetings.map((greeting, index) => (
              <motion.div
                key={greeting.id}
                className="bg-white rounded-2xl shadow-xl p-6 border-2 border-tet-gold relative overflow-hidden"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
              >
                {/* Remove button */}
                <button
                  onClick={() => removeGreeting(greeting.id)}
                  className="absolute top-2 right-2 w-6 h-6 flex items-center justify-center bg-red-500 text-white rounded-full text-xs hover:bg-red-600 transition-colors"
                >
                  ✕
                </button>

                {/* Calligraphy */}
                <div className="text-center mb-4">
                  <h3 className="text-3xl font-calligraphy text-tet-red mb-2">
                    {greeting.calligraphy}
                  </h3>
                  <h4 className="text-xl font-bold text-tet-darkRed">
                    {greeting.text}
                  </h4>
                  <p className="text-sm text-gray-600 italic mt-1">
                    {greeting.translation}
                  </p>
                </div>

                {/* Meaning */}
                <div className="bg-tet-cream rounded-lg p-4 mb-3">
                  <p className="text-sm text-gray-700 leading-relaxed">
                    {greeting.meaning}
                  </p>
                </div>

                {/* Region tag */}
                <span className="inline-block px-3 py-1 bg-tet-gold text-tet-darkRed rounded-full text-xs font-semibold">
                  {greeting.region === 'all' ? 'Cả nước' :
                    greeting.region === 'northern' ? 'Miền Bắc' :
                      greeting.region === 'central' ? 'Miền Trung' : 'Miền Nam'}
                </span>

                {/* Decorative elements */}
                <div className="absolute -bottom-2 -right-2 text-4xl opacity-20">
                  🌸
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Stats */}
        {savedGreetings.length > 0 && (
          <motion.div
            className="mt-8 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <div className="inline-block bg-white rounded-full px-6 py-3 shadow-lg">
              <span className="text-tet-red font-bold text-lg">
                {savedGreetings.length} lời chúc đã thu thập
              </span>
              <span className="ml-2">🎊</span>
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

export default GreetingCollection;
