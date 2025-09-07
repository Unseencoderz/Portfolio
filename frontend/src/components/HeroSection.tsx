import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDown, Github, Linkedin, Mail, Download, ExternalLink, X, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTheme } from '@/contexts/ThemeContext';
import { ResumeModal } from './ResumeModal';
import { useProfile, useSocialLinks } from '@/hooks/use-portfolio-data';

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
  const [showResumeModal, setShowResumeModal] = useState(false);
  const { theme } = useTheme();
  const heroRef = useRef<HTMLDivElement>(null);
  
  // Fetch dynamic data
  const { data: profile, isLoading: profileLoading } = useProfile();
  const { data: socialLinks, isLoading: socialLinksLoading } = useSocialLinks();

  // Memoize current role to avoid unnecessary recalculations
  const currentRole = useMemo(() => roles[currentRoleIndex], [currentRoleIndex]);

  // Typewriter effect for roles - optimized with useCallback
  useEffect(() => {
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
  }, [displayedText, isTyping, currentRole]);

  // Throttled mouse tracking for parallax effects
  const lastMouseUpdate = useRef(0);
  const handleMouseMove = useCallback((e: MouseEvent) => {
    const now = Date.now();
    if (now - lastMouseUpdate.current < 16) return; // ~60fps throttling
    
    lastMouseUpdate.current = now;
    if (heroRef.current) {
      const rect = heroRef.current.getBoundingClientRect();
      setMousePosition({
        x: (e.clientX - rect.left - rect.width / 2) / rect.width,
        y: (e.clientY - rect.top - rect.height / 2) / rect.height,
      });
    }
  }, []);

  useEffect(() => {
    // Check if user prefers reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [handleMouseMove]);

  // Handle escape key to close modal
  useEffect(() => {
    const handleEscKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && showResumeModal) {
        setShowResumeModal(false);
      }
    };

    document.addEventListener('keydown', handleEscKey, { passive: true });
    return () => document.removeEventListener('keydown', handleEscKey);
  }, [showResumeModal]);

  const scrollToSection = useCallback((sectionId: string) => {
    const element = document.querySelector(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleDownloadResume = useCallback(() => {
    const resumeUrl = profile?.resume_url || 'https://drive.google.com/file/d/1-I3zY6O7ZqvsyQpCA0QTHOzlaFodQoRX/view?usp=sharing';
    const link = document.createElement('a');
    link.href = resumeUrl;
    link.download = `${profile?.name || 'Sahil_Gautam'}_Resume.pdf`;
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, [profile]);

  // Memoize parallax transform values
  const parallaxTransforms = useMemo(() => ({
    backgroundX: mousePosition.x * 20,
    backgroundY: mousePosition.y * 20,
    avatarX: mousePosition.x * -10,
    avatarY: mousePosition.y * -10,
  }), [mousePosition.x, mousePosition.y]);

  return (
    <section 
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-background to-muted/20"
      id="home"
    >
      {/* Optimized Background Elements with reduced complexity */}
      <div className="absolute inset-0 opacity-30">
        <motion.div 
          className="absolute top-20 left-20 w-64 h-64 bg-gradient-to-r from-primary/20 to-blue-500/20 rounded-full blur-3xl"
          animate={{
            x: parallaxTransforms.backgroundX,
            y: parallaxTransforms.backgroundY,
          }}
          transition={{ type: "spring", stiffness: 50, damping: 20 }}
        />
        <motion.div 
          className="absolute bottom-20 right-20 w-80 h-80 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full blur-3xl"
          animate={{
            x: parallaxTransforms.backgroundX * -0.5,
            y: parallaxTransforms.backgroundY * -0.5,
          }}
          transition={{ type: "spring", stiffness: 50, damping: 20 }}
        />
      </div>

      {/* Grid Pattern - Simplified */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div 
          className="w-full h-full"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px' // Larger grid for better performance
          }}
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Mobile Avatar - Shows first on mobile */}
          <motion.div
            className="relative lg:hidden order-1"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.div
              className="relative mx-auto w-64 h-64"
              animate={{
                x: parallaxTransforms.avatarX,
                y: parallaxTransforms.avatarY,
              }}
              transition={{ type: "spring", stiffness: 50, damping: 20 }}
            >
              {/* Optimized Avatar Container */}
              <div className="relative w-full h-full">
                {/* Background Glow Effect */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-primary/30 to-blue-500/30 rounded-full blur-2xl"
                  animate={{
                    scale: [1, 1.1, 1],
                    rotate: [0, 180, 360],
                  }}
                  transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
                
                {/* Main Avatar */}
                <motion.div
                  className="relative w-full h-full rounded-full overflow-hidden border-4 border-primary/20 shadow-2xl"
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                >
                  <img
                    src={profile?.avatar_url || "https://res.cloudinary.com/dqeyxipob/image/upload/v1757168940/image_tlflih.jpg"}
                    alt={profile?.name || "Sahil Gautam"}
                    className="w-full h-full object-cover"
                    loading="eager"
                    decoding="async"
                  />
                  
                  {/* Overlay Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/20 via-transparent to-transparent" />
                </motion.div>

                {/* Floating Elements - Reduced for performance */}
                <motion.div
                  className="absolute -top-4 -right-4 w-8 h-8 bg-primary rounded-full shadow-lg"
                  animate={{
                    y: [0, -10, 0],
                    scale: [1, 1.1, 1],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
                
                <motion.div
                  className="absolute -bottom-4 -left-4 w-6 h-6 bg-blue-500 rounded-full shadow-lg"
                  animate={{
                    y: [0, 10, 0],
                    x: [0, 5, 0],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1
                  }}
                />
              </div>
            </motion.div>
          </motion.div>

          {/* Left Column - Text Content */}
          <motion.div
            className="text-left space-y-8 lg:order-1 order-2"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {/* Greeting */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              <p className="text-lg text-muted-foreground mb-2">Hello, I'm</p>
              <h1 className="text-5xl md:text-7xl font-bold gradient-text leading-tight">
                {profileLoading ? 'Loading...' : (profile?.name || 'Sahil Gautam')}
              </h1>
            </motion.div>

            {/* Role with Typewriter Effect */}
            <motion.div
              className="h-16 flex items-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              <span className="text-2xl md:text-3xl font-semibold text-foreground">
                {displayedText}
                <motion.span
                  className="inline-block w-0.5 h-8 bg-primary ml-1"
                  animate={{ opacity: [1, 0] }}
                  transition={{ duration: 0.8, repeat: Infinity, repeatType: "reverse" }}
                />
              </span>
            </motion.div>

            {/* Description */}
            <motion.p
              className="text-lg text-muted-foreground leading-relaxed max-w-xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
            >
              {profileLoading ? 'Loading...' : (profile?.description || 'Passionate about creating innovative web solutions and competitive programming. I build scalable applications with modern technologies and love solving complex problems.')}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
            >
              <Button
                size="lg"
                onClick={() => scrollToSection('#projects')}
                className="group bg-gradient-to-r from-primary to-blue-600 hover:from-primary/90 hover:to-blue-600/90 text-white shadow-lg hover:shadow-xl transition-all duration-300"
              >
                View My Work
                <ArrowDown className="ml-2 h-4 w-4 group-hover:translate-y-1 transition-transform" />
              </Button>
              
              <div className="flex gap-3">
                <Button
                  variant="outline"
                  size="lg"
                  onClick={handleDownloadResume}
                  className="group border-2 hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                >
                  <Download className="mr-2 h-4 w-4 group-hover:scale-110 transition-transform" />
                  Resume
                </Button>
                
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => setShowResumeModal(true)}
                  className="group border-2 hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                >
                  <Eye className="mr-2 h-4 w-4 group-hover:scale-110 transition-transform" />
                  Preview
                </Button>
              </div>
            </motion.div>

            {/* Social Links */}
            <motion.div
              className="flex gap-6 pt-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.0, duration: 0.6 }}
            >
              {socialLinksLoading ? (
                <div className="flex gap-6">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="w-11 h-11 bg-muted/50 rounded-full animate-pulse" />
                  ))}
                </div>
              ) : (
                socialLinks?.map((link) => {
                  const iconMap: { [key: string]: any } = {
                    'github': Github,
                    'linkedin': Linkedin,
                    'email': Mail
                  };
                  const Icon = iconMap[link.platform.toLowerCase()] || Github;
                  
                  return (
                    <a
                      key={link.id}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group p-3 rounded-full bg-muted/50 hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:scale-110"
                      aria-label={link.platform}
                    >
                      <Icon className="h-5 w-5" />
                    </a>
                  );
                })
              )}
            </motion.div>
          </motion.div>

          {/* Right Column - Avatar/Image (Desktop Only) */}
          <motion.div
            className="relative hidden lg:block"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
          >
            <motion.div
              className="relative mx-auto w-80 h-80 md:w-96 md:h-96"
              animate={{
                x: parallaxTransforms.avatarX,
                y: parallaxTransforms.avatarY,
              }}
              transition={{ type: "spring", stiffness: 50, damping: 20 }}
            >
              {/* Optimized Avatar Container */}
              <div className="relative w-full h-full">
                {/* Background Glow Effect */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-primary/30 to-blue-500/30 rounded-full blur-2xl"
                  animate={{
                    scale: [1, 1.1, 1],
                    rotate: [0, 180, 360],
                  }}
                  transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
                
                {/* Main Avatar */}
                <motion.div
                  className="relative w-full h-full rounded-full overflow-hidden border-4 border-primary/20 shadow-2xl"
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                >
                  <img
                    src={profile?.avatar_url || "https://res.cloudinary.com/dqeyxipob/image/upload/v1757168940/image_tlflih.jpg"}
                    alt={profile?.name || "Sahil Gautam"}
                    className="w-full h-full object-cover"
                    loading="eager" // Load immediately for hero image
                    decoding="async"
                  />
                  
                  {/* Overlay Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/20 via-transparent to-transparent" />
                </motion.div>

                {/* Floating Elements - Reduced for performance */}
                <motion.div
                  className="absolute -top-4 -right-4 w-8 h-8 bg-primary rounded-full shadow-lg"
                  animate={{
                    y: [0, -10, 0],
                    scale: [1, 1.1, 1],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
                
                <motion.div
                  className="absolute -bottom-4 -left-4 w-6 h-6 bg-blue-500 rounded-full shadow-lg"
                  animate={{
                    y: [0, 10, 0],
                    x: [0, 5, 0],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1
                  }}
                />
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.6 }}
        >
          <motion.button
            onClick={() => scrollToSection('#about')}
            className="group flex flex-col items-center space-y-2 text-muted-foreground hover:text-primary transition-colors duration-300"
            whileHover={{ y: -5 }}
            aria-label="Scroll to about section"
          >
            <span className="text-sm font-medium">Scroll Down</span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              <ArrowDown className="h-5 w-5" />
            </motion.div>
          </motion.button>
        </motion.div>
      </div>

      {/* Resume Modal */}
      <AnimatePresence>
        {showResumeModal && (
          <ResumeModal 
            isOpen={showResumeModal} 
            onClose={() => setShowResumeModal(false)} 
          />
        )}
      </AnimatePresence>
    </section>
  );
};