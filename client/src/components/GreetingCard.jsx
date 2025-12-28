import { motion, AnimatePresence } from 'framer-motion';

const GreetingCard = ({ greeting, onClose, onSave }) => {
  if (!greeting) return null;

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Lời Chúc Tết',
          text: `${greeting.text}\n${greeting.translation}\n\n${greeting.meaning}`,
        });
      } catch (err) {
        console.log('Error sharing:', err);
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(
        `${greeting.text}\n${greeting.translation}\n\n${greeting.meaning}`
      );
      alert('Đã sao chép lời chúc! 📋');
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="relative max-w-lg w-full bg-gradient-to-br from-tet-cream via-tet-lightGold to-tet-peach rounded-3xl shadow-2xl p-8 border-4 border-tet-gold"
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          exit={{ scale: 0, rotate: 180 }}
          transition={{ type: "spring", duration: 0.8 }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Decorative corners */}
          <div className="absolute top-2 left-2 text-3xl">🏮</div>
          <div className="absolute top-2 right-2 text-3xl">🏮</div>
          <div className="absolute bottom-2 left-2 text-3xl">🧧</div>
          <div className="absolute bottom-2 right-2 text-3xl">🧧</div>

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center bg-tet-red text-white rounded-full hover:bg-tet-darkRed transition-colors z-10"
          >
            ✕
          </button>

          {/* Main greeting in calligraphy */}
          <motion.div
            className="text-center mb-6"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <h2 className="text-5xl font-calligraphy text-tet-red mb-2 drop-shadow-lg">
              {greeting.calligraphy}
            </h2>
            <h3 className="text-3xl font-bold text-tet-darkRed mb-2">
              {greeting.text}
            </h3>
            <p className="text-lg text-gray-700 italic">
              {greeting.translation}
            </p>
          </motion.div>

          {/* Meaning */}
          <motion.div
            className="bg-white bg-opacity-60 rounded-2xl p-6 mb-4 backdrop-blur-sm"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <h4 className="text-sm font-semibold text-tet-red mb-2 uppercase tracking-wide">
              Ý Nghĩa
            </h4>
            <p className="text-gray-800 leading-relaxed">
              {greeting.meaning}
            </p>
          </motion.div>

          {/* Origin */}
          <motion.div
            className="bg-white bg-opacity-60 rounded-2xl p-6 mb-6 backdrop-blur-sm"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            <h4 className="text-sm font-semibold text-tet-red mb-2 uppercase tracking-wide">
              Nguồn Gốc
            </h4>
            <p className="text-gray-800 leading-relaxed">
              {greeting.origin}
            </p>
            <span className="inline-block mt-2 px-3 py-1 bg-tet-gold text-tet-darkRed rounded-full text-xs font-semibold">
              {greeting.region === 'all' ? 'Cả nước' :
                greeting.region === 'northern' ? 'Miền Bắc' :
                  greeting.region === 'central' ? 'Miền Trung' : 'Miền Nam'}
            </span>
          </motion.div>

          {/* Action buttons */}
          <motion.div
            className="flex gap-3"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.9 }}
          >
            <button
              onClick={onSave}
              className="flex-1 bg-tet-red text-white py-3 rounded-xl font-semibold hover:bg-tet-darkRed transition-colors shadow-lg"
            >
              💝 Lưu Lại
            </button>
            <button
              onClick={handleShare}
              className="flex-1 bg-tet-gold text-tet-darkRed py-3 rounded-xl font-semibold hover:bg-yellow-500 transition-colors shadow-lg"
            >
              📤 Chia Sẻ
            </button>
          </motion.div>

          {/* Floating petals decoration */}
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-tet-peach rounded-full opacity-50"
              style={{
                left: `${20 + i * 15}%`,
                top: `${10 + i * 10}%`,
              }}
              animate={{
                y: [0, -10, 0],
                rotate: [0, 180, 360],
              }}
              transition={{
                duration: 3,
                delay: i * 0.2,
                repeat: Infinity,
              }}
            />
          ))}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default GreetingCard;
