
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ThemeProvider } from '@/contexts/ThemeContext';
import { Navigation } from '@/components/Navigation';
import { HeroSection } from '@/components/HeroSection';
import { AboutSection } from '@/components/AboutSection';
import { ProjectsSection } from '@/components/ProjectsSection';
import { ContactSection } from '@/components/ContactSection';
import { CustomCursor } from '@/components/CustomCursor';
import { EasterEgg } from '@/components/EasterEgg';
import { Preloader } from '@/components/Preloader';
import { ThreeDShowcase } from '@/components/ThreeDShowcase';
import { SkillMap } from '@/components/SkillMap';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { ProjectShowcaseFallback } from '@/components/ProjectShowcaseFallback';

const Index = () => {
  const [isLoading, setIsLoading] = useState(true);

  const handleLoadingComplete = () => {
    setIsLoading(false);
  };

  return (
    <ThemeProvider>
      <div className="min-h-screen relative overflow-x-hidden">
        {/* Preloader */}
        {isLoading && <Preloader onLoadingComplete={handleLoadingComplete} />}
        
        {/* Main Site Content */}
        {!isLoading && (
          <>
            {/* Custom Cursor */}
            <CustomCursor />
            
            {/* Easter Egg */}
            <EasterEgg />
            
            {/* Navigation */}
            <Navigation />
            
                        {/* Main Content */}
            <main className="relative">
              <HeroSection />
              <AboutSection />
              
              <ErrorBoundary
                componentName="Skill Map"
                fallback={
                  <section className="py-24 bg-gradient-to-b from-muted/20 to-background">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                      <h2 className="text-4xl font-bold mb-4">Skills Overview</h2>
                      <p className="text-muted-foreground">Interactive skill map temporarily unavailable.</p>
                    </div>
                  </section>
                }
              >
                <SkillMap />
              </ErrorBoundary>
              
              {/* Temporarily using fallback component to avoid WebGL issues */}
              <ProjectShowcaseFallback />
              
              <ProjectsSection />
              
              {/* Get In Touch CTA after MY Projects */}
              <motion.section
                className="py-16 bg-muted/10"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                  >
                    <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                      <span className="bg-gradient-to-r from-foreground via-primary to-foreground bg-clip-text text-transparent">
                        Ready to Work Together?
                      </span>
                    </h2>
                    <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                      I'm always interested in new opportunities and exciting projects. 
                      Let's discuss how we can bring your ideas to life!
                    </p>
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Button 
                        size="lg" 
                        className="text-lg px-8 py-6 bg-primary hover:bg-primary/90 text-primary-foreground"
                        onClick={() => {
                          const contactSection = document.querySelector('#contact');
                          if (contactSection) {
                            contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                          }
                        }}
                      >
                        Get In Touch
                      </Button>
                    </motion.div>
                  </motion.div>
                </div>
              </motion.section>
              
              <ContactSection />
            </main>
            
            {/* Footer */}
            <footer className="relative py-12 bg-gradient-to-t from-muted/50 to-background border-t border-border/20">
          <div className="absolute inset-0 opacity-30">
            <div className="absolute top-0 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl" />
          </div>
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
              {/* Brand */}
              <div className="text-center md:text-left">
                <h3 className="text-2xl font-bold gradient-text mb-4">Sahil Gautam</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Creating beautiful, functional, and innovative digital experiences 
                  that push the boundaries of what's possible on the web.
                </p>
              </div>
              
              {/* Quick Links */}
              <div className="text-center">
                <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
                <ul className="space-y-2">
                  {['About', 'Projects', 'Contact'].map((link) => (
                    <li key={link}>
                      <a
                        href={`#${link.toLowerCase()}`}
                        className="text-muted-foreground hover:text-primary transition-colors duration-300 hover:underline"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              
              {/* Contact Info */}
              <div className="text-center md:text-right">
                <h4 className="text-lg font-semibold mb-4">Get In Touch</h4>
                <div className="space-y-2">
                  <p className="text-muted-foreground">
                    <a 
                      href="mailto:sahilgautam0097@gmail.com" 
                      className="hover:text-primary transition-colors duration-300"
                    >
                      sahilgautam0097@gmail.com
                    </a>
                  </p>
                  <p className="text-muted-foreground">
                    <a 
                      href="tel:+919369405874" 
                      className="hover:text-primary transition-colors duration-300"
                    >
                      +91-9369405874
                    </a>
                  </p>
                  <p className="text-muted-foreground">Kanpur, India</p>
                </div>
              </div>
            </div>
            
            {/* Bottom Bar */}
            <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-border/20">
              <div className="text-muted-foreground mb-4 md:mb-0 text-center md:text-left">
                <p>© 2024 Sahil Gautam. All rights reserved.</p>
              </div>
              
              <div className="flex items-center space-x-6">
                <div className="text-sm text-muted-foreground">
                  Built with ❤️ using React, TypeScript & Framer Motion
                </div>
                
                {/* Social Links */}
                <div className="flex space-x-4">
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-primary transition-colors duration-300"
                    aria-label="GitHub"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                    </svg>
                  </a>
                  
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-primary transition-colors duration-300"
                    aria-label="LinkedIn"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                  </a>
                  
                  <a
                    href="mailto:sahilgautam0097@gmail.com"
                    className="text-muted-foreground hover:text-primary transition-colors duration-300"
                    aria-label="Email"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
            
            {/* Hidden Easter Egg Hint */}
            <div className="text-center mt-8">
              <p className="text-xs text-muted-foreground/60">
                💡 Try the classic cheat code for a surprise!
              </p>
            </div>
                      </div>
            </footer>
          </>
        )}
      </div>
    </ThemeProvider>
  );
};

export default Index;
