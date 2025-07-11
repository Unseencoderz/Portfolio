import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useHotkeys } from 'react-hotkeys-hook';

const KONAMI_CODE = [
  'ArrowUp', 'ArrowUp', 
  'ArrowDown', 'ArrowDown',
  'ArrowLeft', 'ArrowRight', 
  'ArrowLeft', 'ArrowRight',
  'KeyB', 'KeyA'
];

export const EasterEgg = () => {
  const [keySequence, setKeySequence] = useState<string[]>([]);
  const [isEasterEggActive, setIsEasterEggActive] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      setKeySequence(prev => {
        const newSequence = [...prev, event.code].slice(-10); // Keep only last 10 keys
        
        // Check if the sequence matches the Konami code
        if (newSequence.length >= KONAMI_CODE.length) {
          const lastKeys = newSequence.slice(-KONAMI_CODE.length);
          if (JSON.stringify(lastKeys) === JSON.stringify(KONAMI_CODE)) {
            setIsEasterEggActive(true);
            setShowConfetti(true);
            
            // Add rainbow class to body
            document.body.classList.add('rainbow-mode');
            
            // Remove after 10 seconds
            setTimeout(() => {
              setIsEasterEggActive(false);
              setShowConfetti(false);
              document.body.classList.remove('rainbow-mode');
            }, 10000);
            
            return [];
          }
        }
        
        return newSequence;
      });
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <AnimatePresence>
      {isEasterEggActive && (
        <>
          {/* Rainbow Overlay */}
          <motion.div
            className="fixed inset-0 pointer-events-none z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-red-500 via-yellow-500 via-green-500 via-blue-500 via-indigo-500 to-purple-500 opacity-10 animate-gradient-x" />
          </motion.div>

          {/* Celebration Message */}
          <motion.div
            className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50 pointer-events-none"
            initial={{ scale: 0, rotate: -180, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            exit={{ scale: 0, rotate: 180, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            <div className="bg-background/90 backdrop-blur-xl border border-border/20 rounded-2xl p-8 text-center shadow-2xl">
              <motion.div
                className="text-6xl mb-4"
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 0.5, repeat: Infinity }}
              >
                🌈
              </motion.div>
              <h2 className="text-2xl font-bold mb-2 gradient-text">
                Easter Egg Activated!
              </h2>
              <p className="text-muted-foreground">
                You found the secret Konami code! 🎉
              </p>
            </div>
          </motion.div>

          {/* Floating Emojis */}
          {showConfetti && [...Array(20)].map((_, i) => (
            <FloatingEmoji key={i} delay={i * 0.1} />
          ))}
        </>
      )}
    </AnimatePresence>
  );
};

const FloatingEmoji = ({ delay }: { delay: number }) => {
  const emojis = ['🎉', '✨', '🌟', '💫', '🎊', '🚀', '🔥', '⚡'];
  const emoji = emojis[Math.floor(Math.random() * emojis.length)];
  
  return (
    <motion.div
      className="fixed text-4xl pointer-events-none z-50"
      style={{
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
      }}
      initial={{ 
        opacity: 0, 
        scale: 0,
        rotate: Math.random() * 360,
      }}
      animate={{ 
        opacity: [0, 1, 1, 0],
        scale: [0, 1.2, 1, 0],
        y: [-50, -100, -150, -200],
        rotate: Math.random() * 720,
      }}
      transition={{ 
        duration: 3,
        delay,
        ease: "easeOut"
      }}
    >
      {emoji}
    </motion.div>
  );
};