
import React, { useState, useEffect, useRef } from 'react';
import { Code, Palette, Rocket, Users } from 'lucide-react';

const stats = [
  { icon: Code, label: 'Projects Completed', value: 50, suffix: '+' },
  { icon: Users, label: 'Happy Clients', value: 30, suffix: '+' },
  { icon: Palette, label: 'Design Awards', value: 8, suffix: '' },
  { icon: Rocket, label: 'Years Experience', value: 5, suffix: '+' },
];

export const AboutSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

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
          <div className={`space-y-8 ${isVisible ? 'animate-slide-in-left' : 'opacity-0'}`}>
            <div>
              <h2 className="text-4xl lg:text-5xl font-bold mb-6">
                About{' '}
                <span className="gradient-text">Me</span>
              </h2>
              <div className="w-20 h-1 gradient-bg rounded-full mb-8"></div>
            </div>

            <div className="space-y-6 text-muted-foreground text-lg leading-relaxed">
              <p>
                I'm a passionate full-stack developer with a keen eye for design and a love for creating 
                digital experiences that make a difference. My journey in tech started over 5 years ago, 
                and I've been constantly learning and evolving ever since.
              </p>
              <p>
                I specialize in modern web technologies like React, TypeScript, and Node.js, but I'm 
                always excited to explore new tools and frameworks. When I'm not coding, you'll find me 
                experimenting with 3D graphics, contributing to open-source projects, or mentoring 
                aspiring developers.
              </p>
              <p>
                My goal is to bridge the gap between beautiful design and functional code, creating 
                products that not only look amazing but also provide exceptional user experiences.
              </p>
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
          </div>

          {/* Right Column - Stats */}
          <div className={`grid grid-cols-2 gap-6 ${isVisible ? 'animate-slide-up' : 'opacity-0'}`}>
            {stats.map((stat, index) => (
              <StatCard key={stat.label} stat={stat} delay={index * 200} isVisible={isVisible} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

interface StatCardProps {
  stat: typeof stats[0];
  delay: number;
  isVisible: boolean;
}

const StatCard: React.FC<StatCardProps> = ({ stat, delay, isVisible }) => {
  const [count, setCount] = useState(0);
  const { icon: Icon, label, value, suffix } = stat;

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
        <div className="w-12 h-12 gradient-bg rounded-xl flex items-center justify-center">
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
