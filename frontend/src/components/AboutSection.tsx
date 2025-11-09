
import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Code, Palette, Rocket, Users } from 'lucide-react';
import { useAboutSections, useStats } from '@/hooks/use-portfolio-data';

// Note: Stats are now fetched dynamically from the database via useStats hook

export const AboutSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  
  // Fetch dynamic data
  const { data: aboutSections, isLoading: aboutSectionsLoading } = useAboutSections();
  const { data: stats, isLoading: statsLoading } = useStats();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="py-20 bg-background" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Text Content */}
          <motion.div 
            className="space-y-8"
            initial={{ opacity: 0, x: -50 }}
            animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <div>
              <h2 className="text-4xl lg:text-5xl font-bold mb-6">
                About <span className="gradient-text">Me</span>
              </h2>
              <div className="w-20 h-1 bg-gradient-to-r from-primary to-blue-500 rounded-full mb-8"></div>
            </div>
  
            <div className="space-y-6 text-muted-foreground text-lg leading-relaxed">
              {aboutSectionsLoading ? (
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="h-4 bg-muted/50 rounded animate-pulse" />
                  ))}
                </div>
              ) : (
                aboutSections?.map((section) => (
                  <p key={section.id}>
                    {section.content}
                  </p>
                ))
              )}
            </div>
  
            <div className="flex flex-wrap gap-3">
              {['React', 'TypeScript', 'Node.js', 'Python', 'Three.js', 'UI/UX Design'].map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-2 glass rounded-full text-sm font-medium hover:bg-primary/10 transition-colors duration-300"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
  
          {/* Right Column - Stats */}
          <motion.div 
            className="grid grid-cols-2 gap-6"
            initial={{ opacity: 0, y: 50 }}
            animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            {statsLoading ? (
              [1, 2, 3, 4].map((i) => (
                <div key={i} className="glass p-6 rounded-2xl animate-pulse">
                  <div className="w-12 h-12 bg-muted/50 rounded-xl mb-4" />
                  <div className="h-8 bg-muted/50 rounded mb-2" />
                  <div className="h-4 bg-muted/30 rounded w-3/4" />
                </div>
              ))
            ) : (
              stats?.map((stat, index) => (
                <StatCard key={stat.id} stat={stat} delay={index * 200} isVisible={isVisible} />
              ))
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
  

interface StatCardProps {
  stat: any; // Dynamic stat from database
  delay: number;
  isVisible: boolean;
}

const StatCard: React.FC<StatCardProps> = ({ stat, delay, isVisible }) => {
  const [count, setCount] = useState(0);
  const { label, value, suffix, icon } = stat;
  
  // Icon mapping for dynamic icons
  const iconMap: { [key: string]: any } = {
    'Code': Code,
    'Users': Users,
    'Palette': Palette,
    'Rocket': Rocket
  };
  const Icon = iconMap[icon] || Code;

  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        let start = 0;
        const increment = value / 30;
        const counter = setInterval(() => {
          start += increment;
          if (start >= value) {
            setCount(value);
            clearInterval(counter);
          } else {
            setCount(Math.floor(start));
          }
        }, 50);
      }, delay);

      return () => clearTimeout(timer);
    }
  }, [isVisible, value, delay]);

  return (
    <div className="glass p-6 rounded-2xl hover-lift hover:bg-primary/5 transition-all duration-300">
      <div className="flex flex-col items-center text-center space-y-4">
        <div className="w-12 h-12 bg-gradient-to-r from-primary to-blue-500 rounded-xl flex items-center justify-center">
          <Icon className="w-6 h-6 text-white" />
        </div>
        <div>
          <div className="text-3xl font-bold gradient-text">
            {count}{suffix}
          </div>
          <div className="text-sm text-muted-foreground mt-1">
            {label}
          </div>
        </div>
      </div>
    </div>
  );
};
