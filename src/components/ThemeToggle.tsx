
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';

export const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <motion.button
      onClick={toggleTheme}
      className="relative w-14 h-8 bg-muted/30 backdrop-blur-sm rounded-full p-1 border border-border/20 hover:border-border/40 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-primary/50"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
    >
      {/* Toggle background glow */}
      <motion.div
        className="absolute inset-0 rounded-full opacity-20"
        style={{
          background: theme === 'dark' 
            ? 'radial-gradient(circle, rgba(255,215,0,0.3) 0%, transparent 70%)'
            : 'radial-gradient(circle, rgba(147,197,253,0.3) 0%, transparent 70%)'
        }}
        animate={{
          scale: theme === 'dark' ? 1.2 : 1,
        }}
        transition={{ duration: 0.3 }}
      />
      
      {/* Sliding indicator */}
      <motion.div
        className="w-6 h-6 bg-background rounded-full shadow-lg flex items-center justify-center relative z-10"
        animate={{
          x: theme === 'dark' ? 24 : 0,
        }}
        transition={{
          type: "spring",
          stiffness: 500,
          damping: 30
        }}
      >
        <AnimatePresence mode="wait" initial={false}>
          {theme === 'light' ? (
            <motion.div
              key="sun"
              initial={{ rotate: -90, scale: 0.5, opacity: 0 }}
              animate={{ rotate: 0, scale: 1, opacity: 1 }}
              exit={{ rotate: 90, scale: 0.5, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Sun className="w-4 h-4 text-amber-500" />
            </motion.div>
          ) : (
            <motion.div
              key="moon"
              initial={{ rotate: 90, scale: 0.5, opacity: 0 }}
              animate={{ rotate: 0, scale: 1, opacity: 1 }}
              exit={{ rotate: -90, scale: 0.5, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Moon className="w-4 h-4 text-blue-400" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Floating particles effect */}
      {theme === 'dark' && (
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-amber-400 rounded-full"
              style={{
                left: `${20 + i * 20}%`,
                top: `${30 + i * 10}%`,
              }}
              animate={{
                y: [-2, 2, -2],
                opacity: [0.3, 0.8, 0.3],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: i * 0.3,
              }}
            />
          ))}
        </div>
      )}
    </motion.button>
  );
};
