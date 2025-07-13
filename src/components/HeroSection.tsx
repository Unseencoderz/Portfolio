
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDown, Github, Linkedin, Mail, Download, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTheme } from '@/contexts/ThemeContext';

const roles = [
  "Software Engineer",
  "Full-Stack Developer", 
  "MERN Stack Developer",
  "Competitive Programmer",
  "React Developer"
];

export const HeroSection = () => {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(true);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const { theme } = useTheme();
  const heroRef = useRef<HTMLElement>(null);

  // Typewriter effect for roles
  useEffect(() => {
    const currentRole = roles[currentRoleIndex];
    let timeout: NodeJS.Timeout;

    if (isTyping) {
      if (displayedText.length < currentRole.length) {
        timeout = setTimeout(() => {
          setDisplayedText(currentRole.slice(0, displayedText.length + 1));
        }, 100);
      } else {
        timeout = setTimeout(() => {
          setIsTyping(false);
        }, 2000);
      }
    } else {
      if (displayedText.length > 0) {
        timeout = setTimeout(() => {
          setDisplayedText(displayedText.slice(0, -1));
        }, 50);
      } else {
        setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
        setIsTyping(true);
      }
    }

    return () => clearTimeout(timeout);
  }, [displayedText, isTyping, currentRoleIndex]);

  // Mouse tracking for parallax effects
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (heroRef.current) {
        const rect = heroRef.current.getBoundingClientRect();
        setMousePosition({
          x: (e.clientX - rect.left - rect.width / 2) / rect.width,
          y: (e.clientY - rect.top - rect.height / 2) / rect.height,
        });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.querySelector(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section 
      ref={heroRef}
      id="home" 
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-background to-muted/20"
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Gradient Orbs */}
        <motion.div
          className={`absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl opacity-30 ${
            theme === 'dark' 
              ? 'bg-gradient-to-r from-blue-500 to-purple-600' 
              : 'bg-gradient-to-r from-blue-300 to-purple-400'
          }`}
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 50, 0],
            y: [0, -30, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          style={{
            transform: `translate(${mousePosition.x * 30}px, ${mousePosition.y * 30}px)`,
          }}
        />
        
        <motion.div
          className={`absolute bottom-1/4 right-1/3 w-80 h-80 rounded-full blur-3xl opacity-25 ${
            theme === 'dark'
              ? 'bg-gradient-to-r from-emerald-500 to-cyan-500'
              : 'bg-gradient-to-r from-emerald-300 to-cyan-300'
          }`}
          animate={{
            scale: [1, 1.3, 1],
            x: [0, -40, 0],
            y: [0, 40, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
          style={{
            transform: `translate(${mousePosition.x * -40}px, ${mousePosition.y * -20}px)`,
          }}
        />

        <motion.div
          className={`absolute top-1/2 right-1/4 w-64 h-64 rounded-full blur-3xl opacity-20 ${
            theme === 'dark'
              ? 'bg-gradient-to-r from-pink-500 to-orange-500'
              : 'bg-gradient-to-r from-pink-300 to-orange-300'
          }`}
          animate={{
            scale: [1, 1.1, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "linear"
          }}
          style={{
            transform: `translate(${mousePosition.x * 20}px, ${mousePosition.y * 50}px)`,
          }}
        />

        {/* Floating Particles */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-primary/40 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [-10, 10, -10],
              x: [-5, 5, -5],
              opacity: [0.2, 0.8, 0.2],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div 
          className="w-full h-full"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px'
          }}
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          {/* Avatar */}
          <motion.div
            className="mb-12 mt-8"
            initial={{ opacity: 0, scale: 0.5, y: -50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 1, ease: "easeOut" }}
          >
            <div className="relative mx-auto w-48 h-48 sm:w-56 sm:h-56 lg:w-64 lg:h-64">
              {/* Triangular Avatar Container with Glassmorphism */}
              <motion.div
                className="relative w-full h-full"
                whileHover={{ scale: 1.05 }}
                style={{
                  clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)',
                }}
              >
<<<<<<< HEAD
                <div className="w-full h-full rounded-full bg-background/80 backdrop-blur-sm p-3 border border-white/20">
                  {/* Replace this img with your actual photo */}
                  <img
                    src="/image.jpg"
                    alt="Sahil Gautam"
                    className="w-full h-full rounded-full object-cover"
                  />
=======
                <div 
                  className="w-full h-full bg-gradient-to-br from-primary/50 via-blue-500/50 to-purple-500/50 backdrop-blur-sm p-1"
                  style={{
                    clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)',
                  }}
                >
                  <div 
                    className="w-full h-full bg-background/80 backdrop-blur-sm border border-white/20 p-3 relative overflow-hidden"
                    style={{
                      clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)',
                    }}
                  >
                    {/* Background Pattern */}
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-blue-500/10" />
                    
                    {/* Geometric Shapes */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="relative">
                        {/* Main Triangle */}
                        <div 
                          className="w-32 h-32 bg-gradient-to-br from-primary/40 to-blue-500/40 backdrop-blur-sm border border-white/30"
                          style={{
                            clipPath: 'polygon(50% 10%, 10% 90%, 90% 90%)',
                          }}
                        />
                        
                        {/* Inner Triangle */}
                        <div 
                          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-gradient-to-br from-purple-500/50 to-cyan-500/50 backdrop-blur-sm border border-white/20"
                          style={{
                            clipPath: 'polygon(50% 20%, 20% 80%, 80% 80%)',
                          }}
                        />
                        
                        {/* Code Symbol */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-2xl font-bold text-primary">
                          &lt;/&gt;
                        </div>
                      </div>
                    </div>
                  </div>
>>>>>>> 53861b1d848efcf3a25f7a4e6d07f235775f810e
                </div>
              </motion.div>
              
              {/* Floating particles around avatar */}
              {[...Array(8)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-1 h-1 bg-primary/60"
                  style={{
                    left: `${15 + (i * 70) % 85}%`,
                    top: `${15 + (i * 50) % 70}%`,
                    clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)',
                  }}
                  animate={{
                    scale: [0.5, 1.5, 0.5],
                    opacity: [0.3, 1, 0.3],
                    rotate: [0, 360],
                  }}
                  transition={{
                    duration: 2 + i * 0.3,
                    repeat: Infinity,
                    delay: i * 0.3,
                  }}
                />
              ))}
            </div>
          </motion.div>

          {/* Greeting */}
          <motion.div
            className="mb-6"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            <span className="inline-block px-6 py-3 rounded-full bg-primary/10 border border-primary/20 text-primary text-lg font-medium backdrop-blur-sm">
              ✨ Welcome I am
            </span>
          </motion.div>

          {/* Name */}
          <motion.h1
            className="text-6xl sm:text-7xl lg:text-8xl font-bold mb-8 relative"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.7, duration: 1, ease: "easeOut" }}
          >
            <span className="bg-gradient-to-r from-foreground via-primary to-foreground bg-clip-text text-transparent leading-tight block">
              Sahil Gautam
            </span>
            
            {/* Glowing effect */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-primary/20 via-primary/30 to-primary/20 blur-2xl -z-10"
              animate={{
                opacity: [0.3, 0.6, 0.3],
                scale: [0.9, 1.1, 0.9],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          </motion.h1>

          {/* Role with Typewriter Effect */}
          <motion.div
            className="h-20 flex items-center justify-center mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.0, duration: 0.8 }}
          >
            <div className="text-2xl sm:text-3xl lg:text-4xl font-light text-muted-foreground">
              <span className="text-foreground">I'm a </span>
              <span className="text-primary font-medium min-w-[300px] inline-block text-left">
                {displayedText}
                <motion.span
                  className="inline-block w-0.5 h-8 bg-primary ml-1"
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                />
              </span>
            </div>
          </motion.div>

          {/* Description */}
          <motion.p
            className="text-lg sm:text-xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.8 }}
          >
            🚀 Passionate developer who transforms ideas into powerful digital realities. With expertise in competitive programming and cutting-edge tech stacks, I craft high-performance applications that scale from concept to global impact. 
            Currently building the future, one line of code at a time.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4, duration: 0.8 }}
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button 
                size="lg" 
                className="text-lg px-8 py-6 bg-primary hover:bg-primary/90 text-primary-foreground group relative overflow-hidden"
                onClick={() => scrollToSection('#projects')}
              >
                <motion.div
                  className="absolute inset-0 bg-white/20"
                  initial={{ x: '-100%' }}
                  whileHover={{ x: '100%' }}
                  transition={{ duration: 0.5 }}
                />
                <span className="relative flex items-center gap-2">
                  View My Work
                  <ExternalLink className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </Button>
            </motion.div>
            
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button 
                variant="outline" 
                size="lg"
                className="text-lg px-8 py-6 border-border/40 hover:bg-muted/50 group"
                onClick={() => {
                  // Create and download resume
                  const resumeUrl = '/resume.pdf';
                  const link = document.createElement('a');
                  link.href = resumeUrl;
                  link.download = 'Sahil_Gautam_Resume.pdf';
                  link.target = '_blank';
                  document.body.appendChild(link);
                  link.click();
                  document.body.removeChild(link);
                }}
              >
                <span className="flex items-center gap-2">
                  View Resume
                  <Download className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
                </span>
              </Button>
            </motion.div>
          </motion.div>

          {/* Social Links */}
          <motion.div
            className="flex justify-center space-x-6 mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.6, duration: 0.8 }}
          >
            {[
              { icon: Github, href: 'https://github.com/Unseencoderz', label: 'GitHub', color: 'hover:text-gray-400' },
              { icon: Linkedin, href: 'https://linkedin.com/in/sahilgautam', label: 'LinkedIn', color: 'hover:text-blue-400' },
              { icon: Mail, href: 'mailto:sahilgautam0097@gmail.com', label: 'Email', color: 'hover:text-green-400' },
            ].map(({ icon: Icon, href, label, color }, index) => (
              <motion.a
                key={label}
                href={href}
                target={href.startsWith('mailto') ? undefined : '_blank'}
                rel={href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
                className={`w-14 h-14 rounded-full bg-muted/30 backdrop-blur-sm border border-border/20 flex items-center justify-center text-muted-foreground transition-all duration-300 ${color} hover:border-primary/40 hover:shadow-lg hover:shadow-primary/20`}
                whileHover={{ 
                  scale: 1.1, 
                  rotate: 5,
                  y: -5 
                }}
                whileTap={{ scale: 0.95 }}
                                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.7 + index * 0.1 }}
                aria-label={label}
              >
                <Icon className="w-5 h-5" />
              </motion.a>
            ))}
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <div className="flex justify-center w-full">
          <motion.button
            onClick={() => scrollToSection('#about')}
            className="text-muted-foreground hover:text-foreground transition-colors duration-300 group"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.0, duration: 0.8 }}
            whileHover={{ y: -5 }}
          >
            <div className="flex flex-col items-center space-y-2">
              <span className="text-sm font-medium">Discover More</span>
              <motion.div
                animate={{ y: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              >
                <ArrowDown className="w-5 h-5 group-hover:text-primary transition-colors" />
              </motion.div>
            </div>
          </motion.button>
        </div>
      </div>

      {/* Bottom fade overlay */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent pointer-events-none" />
    </section>
  );
};
