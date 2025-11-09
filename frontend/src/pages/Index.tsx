
import React, { useState, Suspense, lazy } from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ThemeProvider } from '@/contexts/ThemeContext';
import { Navigation } from '@/components/Navigation';
import { HeroSection } from '@/components/HeroSection';
import { AboutSection } from '@/components/AboutSection';
import { ContactSection } from '@/components/ContactSection';
import CustomCursor from '@/components/CustomCursor';
import { EasterEgg } from '@/components/EasterEgg';
import { Preloader } from '@/components/Preloader';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { useProfile, useSocialLinks } from '@/hooks/use-portfolio-data';

// Lazy load heavy components for better performance
const ProjectsSection = lazy(() => import('@/components/ProjectsSection').then(module => ({ default: module.ProjectsSection })));
const SkillMap = lazy(() => import('@/components/SkillMap').then(module => ({ default: module.SkillMap })));
const ThreeDShowcase = lazy(() => import('@/components/ThreeDShowcase').then(module => ({ default: module.ThreeDShowcase })));

// Loading fallback component
const SectionLoader = ({ title }: { title: string }) => (
  <section className="py-24 bg-gradient-to-b from-muted/20 to-background">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <div className="animate-pulse">
        <div className="h-8 bg-muted/50 rounded-lg w-64 mx-auto mb-4"></div>
        <div className="h-4 bg-muted/30 rounded w-96 mx-auto"></div>
      </div>
    </div>
  </section>
);

const Index = () => {
  const [isLoading, setIsLoading] = useState(true);
  const { data: profile } = useProfile();
  const { data: socialLinks } = useSocialLinks();

  const handleLoadingComplete = () => {
    setIsLoading(false);
  };

  return (
    <ThemeProvider>
      <div className={`min-h-screen relative overflow-x-hidden ${!isLoading ? 'custom-cursor-active' : ''}`}>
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
                <Suspense fallback={<SectionLoader title="Skills" />}>
                  <SkillMap />
                </Suspense>
              </ErrorBoundary>
              
              <Suspense fallback={<SectionLoader title="Projects" />}>
                <ProjectsSection />
              </Suspense>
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
                <h3 className="text-2xl font-bold gradient-text mb-4">{profile?.name || 'Sahil Gautam'}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {profile?.description || 'Creating beautiful, functional, and innovative digital experiences that push the boundaries of what\'s possible on the web.'}
                </p>
              </div>
              
              {/* Quick Links */}
              <div className="text-center">
                <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
                <nav aria-label="Footer navigation">
                  <ul className="space-y-2">
                    {['About', 'Projects', 'Contact'].map((link) => (
                      <li key={link}>
                        <a
                          href={`#${link.toLowerCase()}`}
                          className="text-muted-foreground hover:text-primary transition-colors duration-300 hover:underline focus:outline-none focus:ring-2 focus:ring-primary/50 rounded"
                          aria-label={`Navigate to ${link} section`}
                        >
                          {link}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              </div>
              
              {/* Contact Info */}
              <div className="text-center md:text-right">
                <h4 className="text-lg font-semibold mb-4">Get In Touch</h4>
                <address className="space-y-2 not-italic">
                  {profile?.email && (
                    <p className="text-muted-foreground">
                      <a 
                        href={`mailto:${profile.email}`}
                        className="hover:text-primary transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-primary/50 rounded"
                        aria-label="Send email"
                      >
                        {profile.email}
                      </a>
                    </p>
                  )}
                  {profile?.phone && (
                    <p className="text-muted-foreground">
                      <a 
                        href={`tel:${profile.phone.replace(/\D/g, '')}`}
                        className="hover:text-primary transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-primary/50 rounded"
                        aria-label="Call phone number"
                      >
                        {profile.phone}
                      </a>
                    </p>
                  )}
                  {profile?.location && (
                    <p className="text-muted-foreground">{profile.location}</p>
                  )}
                  {!profile?.email && !profile?.phone && !profile?.location && (
                    <>
                      <p className="text-muted-foreground">
                        <a 
                          href="mailto:sahilgautam0097@gmail.com" 
                          className="hover:text-primary transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-primary/50 rounded"
                          aria-label="Send email"
                        >
                          sahilgautam0097@gmail.com
                        </a>
                      </p>
                      <p className="text-muted-foreground">
                        <a 
                          href="tel:+919369405874" 
                          className="hover:text-primary transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-primary/50 rounded"
                          aria-label="Call phone number"
                        >
                          +91-9369405874
                        </a>
                      </p>
                      <p className="text-muted-foreground">Kanpur, India</p>
                    </>
                  )}
                </address>
              </div>
            </div>
            
            {/* Bottom Bar */}
            <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-border/20">
              <div className="text-muted-foreground mb-4 md:mb-0 text-center md:text-left">
                <p>© {new Date().getFullYear()} Sahil Gautam. All rights reserved.</p>
              </div>
              
              <div className="flex items-center space-x-6">
                <div className="text-sm text-muted-foreground">
                  Built with ❤️ using React, TypeScript & Framer Motion
                </div>
                
                {/* Social Links */}
                <div className="flex space-x-4" role="list" aria-label="Social media links">
                  {socialLinks && socialLinks.length > 0 ? (
                    socialLinks.map((link) => {
                      const iconMap: { [key: string]: any } = {
                        'github': Github,
                        'linkedin': Linkedin,
                        'email': Mail,
                        'mail': Mail
                      };
                      const Icon = iconMap[link.platform.toLowerCase()] || Github;
                      const isEmail = link.platform.toLowerCase() === 'email' || link.platform.toLowerCase() === 'mail';
                      
                      return (
                        <a
                          key={link.id}
                          href={link.url}
                          target={isEmail ? undefined : '_blank'}
                          rel={isEmail ? undefined : 'noopener noreferrer'}
                          className="text-muted-foreground hover:text-primary transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-primary/50 rounded p-1"
                          aria-label={`Visit ${link.platform} profile`}
                        >
                          <Icon className="w-5 h-5" aria-hidden="true" />
                        </a>
                      );
                    })
                  ) : (
                    <>
                      <a
                        href="https://github.com/Unseencoderz"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-primary transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-primary/50 rounded p-1"
                        aria-label="Visit GitHub profile"
                      >
                        <Github className="w-5 h-5" aria-hidden="true" />
                      </a>
                      <a
                        href="https://linkedin.com/in/sahil-gautam-996155268"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-primary transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-primary/50 rounded p-1"
                        aria-label="Visit LinkedIn profile"
                      >
                        <Linkedin className="w-5 h-5" aria-hidden="true" />
                      </a>
                      <a
                        href="mailto:sahilgautam0097@gmail.com"
                        className="text-muted-foreground hover:text-primary transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-primary/50 rounded p-1"
                        aria-label="Send email"
                      >
                        <Mail className="w-5 h-5" aria-hidden="true" />
                      </a>
                    </>
                  )}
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
