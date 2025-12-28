import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

const PeachTree = ({ onShake }) => {
  const [isShaking, setIsShaking] = useState(false);
  const [petals, setPetals] = useState([]);

  // Detect device shake
  useEffect(() => {
    let lastX = 0, lastY = 0, lastZ = 0;
    let shakeThreshold = 15;

    const handleMotion = (event) => {
      const { x, y, z } = event.accelerationIncludingGravity;

      const deltaX = Math.abs(x - lastX);
      const deltaY = Math.abs(y - lastY);
      const deltaZ = Math.abs(z - lastZ);

      if (deltaX > shakeThreshold || deltaY > shakeThreshold || deltaZ > shakeThreshold) {
        handleShake();
      }

      lastX = x;
      lastY = y;
      lastZ = z;
    };

    if (window.DeviceMotionEvent) {
      window.addEventListener('devicemotion', handleMotion);
    }

    return () => {
      if (window.DeviceMotionEvent) {
        window.removeEventListener('devicemotion', handleMotion);
      }
    };
  }, []);

  const handleShake = () => {
    setIsShaking(true);
    createPetals();
    onShake();
    setTimeout(() => setIsShaking(false), 500);
  };

  const createPetals = () => {
    const newPetals = Array.from({ length: 15 }, (_, i) => ({
      id: Date.now() + i,
      x: Math.random() * 100,
      delay: Math.random() * 0.5,
      rotation: Math.random() * 360,
      duration: 3 + Math.random() * 2,
    }));
    setPetals(prev => [...prev, ...newPetals]);

    // Remove petals after animation
    setTimeout(() => {
      setPetals(prev => prev.filter(p => !newPetals.find(np => np.id === p.id)));
    }, 5000);
  };

  return (
    <div className="relative w-full h-screen flex items-center justify-center overflow-hidden">
      {/* Falling Petals */}
      {petals.map(petal => (
        <motion.div
          key={petal.id}
          className="absolute top-0 w-3 h-3 bg-tet-peach rounded-full opacity-80"
          style={{ left: `${petal.x}%` }}
          initial={{ y: -50, rotate: 0, opacity: 1 }}
          animate={{
            y: window.innerHeight + 50,
            rotate: petal.rotation,
            opacity: 0,
            x: [0, 30, -30, 0]
          }}
          transition={{
            duration: petal.duration,
            delay: petal.delay,
            ease: "easeIn"
          }}
        />
      ))}

      {/* Tree Container */}
      <motion.div
        className={`relative ${isShaking ? 'animate-shake' : ''}`}
        onClick={handleShake}
        style={{ cursor: 'pointer' }}
      >
        {/* Tree Trunk */}
        <div className="relative">
          <svg width="300" height="500" viewBox="0 0 300 500" className="drop-shadow-2xl">
            {/* Trunk */}
            <path
              d="M140 500 Q140 450, 145 400 Q150 350, 148 300 Q146 250, 150 200"
              stroke="#8B4513"
              strokeWidth="15"
              fill="none"
              strokeLinecap="round"
            />

            {/* Main Branches */}
            <path
              d="M150 300 Q120 280, 90 250"
              stroke="#8B4513"
              strokeWidth="8"
              fill="none"
              strokeLinecap="round"
            />
            <path
              d="M150 280 Q180 260, 210 230"
              stroke="#8B4513"
              strokeWidth="8"
              fill="none"
              strokeLinecap="round"
            />
            <path
              d="M148 250 Q110 230, 80 200"
              stroke="#8B4513"
              strokeWidth="8"
              fill="none"
              strokeLinecap="round"
            />
            <path
              d="M150 240 Q190 220, 220 190"
              stroke="#8B4513"
              strokeWidth="8"
              fill="none"
              strokeLinecap="round"
            />
            <path
              d="M150 200 Q150 180, 150 160"
              stroke="#8B4513"
              strokeWidth="10"
              fill="none"
              strokeLinecap="round"
            />

            {/* Peach Blossoms */}
            {[
              { cx: 90, cy: 250 }, { cx: 210, cy: 230 }, { cx: 80, cy: 200 },
              { cx: 220, cy: 190 }, { cx: 150, cy: 160 }, { cx: 130, cy: 180 },
              { cx: 170, cy: 170 }, { cx: 100, cy: 220 }, { cx: 200, cy: 210 },
              { cx: 120, cy: 260 }, { cx: 190, cy: 240 }, { cx: 110, cy: 190 },
              { cx: 160, cy: 200 }, { cx: 140, cy: 220 }, { cx: 180, cy: 250 }
            ].map((blossom, i) => (
              <g key={i}>
                {/* Blossom petals */}
                {[0, 72, 144, 216, 288].map((angle, j) => (
                  <ellipse
                    key={j}
                    cx={blossom.cx + Math.cos(angle * Math.PI / 180) * 4}
                    cy={blossom.cy + Math.sin(angle * Math.PI / 180) * 4}
                    rx="5"
                    ry="8"
                    fill="#FFB6C1"
                    opacity="0.9"
                    transform={`rotate(${angle} ${blossom.cx} ${blossom.cy})`}
                  />
                ))}
                {/* Center */}
                <circle cx={blossom.cx} cy={blossom.cy} r="3" fill="#FFD700" />
              </g>
            ))}
          </svg>

          {/* Tap instruction */}
          <motion.div
            className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-tet-red font-semibold text-lg"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            🌸 Chạm vào cây 🌸
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default PeachTree;
