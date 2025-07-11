import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export const CustomCursor = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [cursorType, setCursorType] = useState('default');
  
  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);
  
  const springConfig = { damping: 25, stiffness: 150 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    const updateCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setIsVisible(true);
    };

    const handleMouseEnter = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      
      if (target.closest('a') || target.closest('button') || target.closest('[role="button"]')) {
        setIsHovering(true);
        setCursorType('pointer');
      } else if (target.closest('input') || target.closest('textarea')) {
        setIsHovering(true);
        setCursorType('text');
      } else {
        setIsHovering(false);
        setCursorType('default');
      }
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseDown = () => {
      setCursorType('click');
    };

    const handleMouseUp = () => {
      setCursorType(isHovering ? 'pointer' : 'default');
    };

    document.addEventListener('mousemove', updateCursor);
    document.addEventListener('mousemove', handleMouseEnter);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mousedown', handleMouseDown);
    document.addEventListener('mouseup', handleMouseUp);

    return () => {
      document.removeEventListener('mousemove', updateCursor);
      document.removeEventListener('mousemove', handleMouseEnter);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [cursorX, cursorY, isHovering]);

  if (!isVisible) return null;

  return (
    <>
      {/* Main Cursor */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999] mix-blend-difference"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
        }}
      >
        <motion.div
          className="relative -translate-x-1/2 -translate-y-1/2"
          animate={{
            scale: isHovering ? 1.5 : 1,
            opacity: cursorType === 'click' ? 0.8 : 1,
          }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
        >
          {/* Outer Ring */}
          <motion.div
            className="absolute inset-0 w-8 h-8 border-2 border-white rounded-full"
            animate={{
              scale: isHovering ? 0.8 : 1,
              borderWidth: isHovering ? 1 : 2,
            }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          />
          
          {/* Inner Dot */}
          <motion.div
            className="absolute top-1/2 left-1/2 w-1 h-1 bg-white rounded-full -translate-x-1/2 -translate-y-1/2"
            animate={{
              scale: isHovering ? 2 : 1,
              opacity: cursorType === 'text' ? 0 : 1,
            }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          />
          
          {/* Text Cursor Line */}
          {cursorType === 'text' && (
            <motion.div
              className="absolute top-1/2 left-1/2 w-0.5 h-4 bg-white -translate-x-1/2 -translate-y-1/2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
          )}
        </motion.div>
      </motion.div>

      {/* Trailing Particles */}
      <TrailParticles cursorX={cursorXSpring} cursorY={cursorYSpring} isHovering={isHovering} />
    </>
  );
};

const TrailParticles = ({ 
  cursorX, 
  cursorY, 
  isHovering 
}: { 
  cursorX: any, 
  cursorY: any, 
  isHovering: boolean 
}) => {
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number; timestamp: number }>>([]);

  useEffect(() => {
    let animationFrame: number;
    
    const updateParticles = () => {
      const now = Date.now();
      const currentX = cursorX.get();
      const currentY = cursorY.get();
      
      setParticles(prev => {
        // Add new particle
        const newParticles = [
          { id: now, x: currentX, y: currentY, timestamp: now },
          ...prev.filter(p => now - p.timestamp < 1000) // Keep particles for 1 second
        ];
        
        return newParticles.slice(0, 15); // Limit to 15 particles
      });
      
      animationFrame = requestAnimationFrame(updateParticles);
    };
    
    if (isHovering) {
      updateParticles();
    } else {
      setParticles([]);
    }
    
    return () => {
      if (animationFrame) {
        cancelAnimationFrame(animationFrame);
      }
    };
  }, [cursorX, cursorY, isHovering]);

  return (
    <>
      {particles.map((particle, index) => {
        const age = Date.now() - particle.timestamp;
        const progress = age / 1000; // 0 to 1 over 1 second
        
        return (
          <motion.div
            key={particle.id}
            className="fixed top-0 left-0 pointer-events-none z-[9998] mix-blend-difference"
            style={{
              x: particle.x,
              y: particle.y,
            }}
            initial={{ opacity: 0.6, scale: 0.5 }}
            animate={{ 
              opacity: Math.max(0, 0.6 - progress),
              scale: Math.max(0, 0.5 - progress * 0.3),
            }}
          >
            <div 
              className="w-2 h-2 bg-white rounded-full -translate-x-1/2 -translate-y-1/2"
              style={{
                boxShadow: `0 0 ${8 - progress * 6}px rgba(255, 255, 255, ${0.5 - progress * 0.3})`,
              }}
            />
          </motion.div>
        );
      })}
    </>
  );
};