import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Skill {
  id: string;
  name: string;
  level: number; // 1-100
  category: string;
  x: number;
  y: number;
  color: string;
  icon: string;
}

interface Connection {
  from: string;
  to: string;
  strength: number; // 1-10
}

const skills: Skill[] = [
  // Programming Languages
  { id: 'javascript', name: 'JavaScript', level: 95, category: 'Language', x: 200, y: 150, color: '#F7DF1E', icon: '/logos/jsLogo.png' },
  { id: 'python', name: 'Python', level: 85, category: 'Language', x: 350, y: 100, color: '#3776AB', icon: '/logos/pyLogo.png' },
  { id: 'cpp', name: 'C++', level: 80, category: 'Language', x: 100, y: 200, color: '#00599C', icon: '/logos/cppLogo.png' },
  { id: 'java', name: 'Java', level: 70, category: 'Language', x: 300, y: 250, color: '#ED8B00', icon: '/logos/javaLogo.png' },
  
  // Frontend Technologies
  { id: 'react', name: 'React', level: 95, category: 'Frontend', x: 500, y: 150, color: '#61DAFB', icon: '/logos/reactLogo.png' },
  { id: 'nextjs', name: 'Next.js', level: 90, category: 'Frontend', x: 450, y: 250, color: '#000000', icon: '/logos/nextjsLogo.png' },
  { id: 'vuejs', name: 'Vue.js', level: 85, category: 'Frontend', x: 600, y: 200, color: '#4FC08D', icon: '/logos/vuejsLogo.png' },
  { id: 'tailwind', name: 'Tailwind CSS', level: 92, category: 'Frontend', x: 550, y: 300, color: '#06B6D4', icon: '/logos/tailwindcssLogo.png' },
  
  // Backend Technologies
  { id: 'nodejs', name: 'Node.js', level: 90, category: 'Backend', x: 150, y: 350, color: '#339933', icon: '/logos/jsLogo.png' },
  { id: 'express', name: 'Express.js', level: 85, category: 'Backend', x: 250, y: 300, color: '#000000', icon: '/logos/expressLogo.png' },
  
  // Databases
  { id: 'mongodb', name: 'MongoDB', level: 88, category: 'Database', x: 400, y: 350, color: '#47A248', icon: '/logos/mongodbLogo.png' },
  { id: 'firebase', name: 'Firebase', level: 85, category: 'Database', x: 50, y: 300, color: '#FFCA28', icon: '/logos/firebaseLogo.png' },
  
  // Tools & DevOps
  { id: 'git', name: 'Git', level: 95, category: 'Tools', x: 100, y: 100, color: '#F05032', icon: '/logos/gitLogo.png' },
  { id: 'vscode', name: 'VS Code', level: 95, category: 'Tools', x: 450, y: 100, color: '#007ACC', icon: '/logos/vscodeLogo.png' },
  { id: 'netlify', name: 'Netlify', level: 80, category: 'DevOps', x: 350, y: 350, color: '#00C7B7', icon: '/logos/netlifyLogo.png' },
];

const connections: Connection[] = [
  // Frontend Framework Connections
  { from: 'javascript', to: 'react', strength: 9 },
  { from: 'react', to: 'nextjs', strength: 9 },
  { from: 'react', to: 'tailwind', strength: 8 },
  { from: 'javascript', to: 'vuejs', strength: 7 },
  { from: 'vuejs', to: 'tailwind', strength: 6 },
  
  // Backend & Full-Stack Connections
  { from: 'javascript', to: 'nodejs', strength: 9 },
  { from: 'nodejs', to: 'express', strength: 9 },
  { from: 'react', to: 'nodejs', strength: 8 },
  { from: 'nextjs', to: 'nodejs', strength: 8 },
  
  // Database Connections
  { from: 'nodejs', to: 'mongodb', strength: 8 },
  { from: 'express', to: 'mongodb', strength: 8 },
  { from: 'react', to: 'firebase', strength: 7 },
  { from: 'nextjs', to: 'firebase', strength: 7 },
  { from: 'mongodb', to: 'firebase', strength: 6 },
  
  // Development Tools
  { from: 'git', to: 'vscode', strength: 9 },
  { from: 'javascript', to: 'vscode', strength: 8 },
  { from: 'react', to: 'vscode', strength: 8 },
  { from: 'nodejs', to: 'vscode', strength: 7 },
  
  // Deployment & DevOps
  { from: 'react', to: 'netlify', strength: 8 },
  { from: 'nextjs', to: 'netlify', strength: 8 },
  { from: 'nodejs', to: 'netlify', strength: 7 },
  { from: 'git', to: 'netlify', strength: 7 },
  
  // Programming Language Connections
  { from: 'javascript', to: 'python', strength: 6 },
  { from: 'python', to: 'cpp', strength: 5 },
  { from: 'java', to: 'cpp', strength: 6 },
  { from: 'javascript', to: 'java', strength: 5 },
  
  // Cross-Platform Connections
  { from: 'react', to: 'mongodb', strength: 6 },
  { from: 'tailwind', to: 'nextjs', strength: 7 },
  { from: 'express', to: 'react', strength: 7 },
];

const SkillNode: React.FC<{
  skill: Skill;
  isSelected: boolean;
  isConnected: boolean;
  onClick: () => void;
}> = React.memo(({ skill, isSelected, isConnected, onClick }) => {
  const size = useMemo(() => 40 + (skill.level / 100) * 30, [skill.level]);
  
  return (
    <motion.div
      className={`absolute cursor-pointer select-none group`}
      style={{
        left: skill.x - size / 2,
        top: skill.y - size / 2,
        width: size,
        height: size,
      }}
      onClick={onClick}
      whileHover={{ scale: 1.2 }}
      whileTap={{ scale: 0.9 }}
      animate={{
        scale: isSelected ? 1.3 : isConnected ? 1.1 : 1,
        opacity: isSelected || isConnected ? 1 : 0.7,
      }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
    >
      {/* Node Circle */}
      <div
        className={`w-full h-full rounded-full border-2 flex items-center justify-center backdrop-blur-sm transition-all duration-300 ${
          isSelected
            ? 'border-white shadow-xl shadow-primary/50'
            : isConnected
            ? 'border-white/60 shadow-lg'
            : 'border-white/30 shadow-md'
        }`}
        style={{
          backgroundColor: skill.color + '80',
          boxShadow: isSelected ? `0 0 30px ${skill.color}` : undefined,
        }}
      >
        <div className="relative w-6 h-6 flex items-center justify-center">
          <div 
            className="absolute inset-0 rounded-full"
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.9)',
              boxShadow: '0 2px 8px rgba(0, 0, 0, 0.2)'
            }}
          />
          <img
            src={skill.icon}
            alt={skill.name}
            className="relative w-5 h-5 object-contain z-10"
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>

      {/* Skill Level Ring */}
      <svg
        className="absolute inset-0 w-full h-full -rotate-90"
        viewBox="0 0 100 100"
      >
        <circle
          cx="50"
          cy="50"
          r="45"
          fill="none"
          stroke="rgba(255,255,255,0.1)"
          strokeWidth="2"
        />
        <motion.circle
          cx="50"
          cy="50"
          r="45"
          fill="none"
          stroke={skill.color}
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray={`${2 * Math.PI * 45}`}
          initial={{ strokeDashoffset: 2 * Math.PI * 45 }}
          animate={{
            strokeDashoffset: 2 * Math.PI * 45 * (1 - skill.level / 100),
          }}
          transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
        />
      </svg>

      {/* Tooltip */}
      <AnimatePresence>
        {(isSelected || isConnected) && (
          <motion.div
            className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-black/90 text-white px-3 py-1 rounded-lg text-sm font-medium whitespace-nowrap z-20"
            initial={{ opacity: 0, y: 10, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.8 }}
            transition={{ duration: 0.2 }}
          >
            {skill.name} - {skill.level}%
            <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-black/90" />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
});

SkillNode.displayName = 'SkillNode';

const ConnectionLine: React.FC<{
  connection: Connection;
  skills: Skill[];
  isVisible: boolean;
}> = React.memo(({ connection, skills, isVisible }) => {
  const fromSkill = skills.find(s => s.id === connection.from);
  const toSkill = skills.find(s => s.id === connection.to);
  
  if (!fromSkill || !toSkill) return null;

  // Color coding based on connection strength
  const getConnectionColor = (strength: number) => {
    if (strength >= 8) return "rgba(34, 197, 94, 0.6)"; // Green for strong connections
    if (strength >= 6) return "rgba(59, 130, 246, 0.6)"; // Blue for medium connections
    if (strength >= 4) return "rgba(251, 191, 36, 0.6)"; // Yellow for weak connections
    return "rgba(255, 255, 255, 0.3)"; // White for very weak connections
  };

  return (
    <motion.line
      x1={fromSkill.x}
      y1={fromSkill.y}
      x2={toSkill.x}
      y2={toSkill.y}
      stroke={getConnectionColor(connection.strength)}
      strokeWidth={Math.max(2, connection.strength / 2.5)}
      strokeDasharray={connection.strength >= 7 ? "0" : "6,3"}
      strokeLinecap="round"
      filter="drop-shadow(0 0 3px rgba(255,255,255,0.4))"
      initial={{ pathLength: 0, opacity: 0 }}
      animate={{
        pathLength: isVisible ? 1 : 0,
        opacity: isVisible ? 0.9 : 0,
      }}
      transition={{ 
        duration: 1.5, 
        ease: "easeInOut",
        delay: connection.strength * 0.03
      }}
    />
  );
});

ConnectionLine.displayName = 'ConnectionLine';

export const SkillMap: React.FC = () => {
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [isVisible, setIsVisible] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Memoize filtered skills for performance
  const filteredSkills = useMemo(() => {
    return activeCategory === 'All' 
      ? skills 
      : skills.filter(skill => skill.category === activeCategory);
  }, [activeCategory]);

  // Memoize connected skills for performance
  const connectedSkills = useMemo(() => {
    if (!selectedSkill) return new Set<string>();
    
    const connected = new Set<string>();
    connections.forEach(conn => {
      if (conn.from === selectedSkill) {
        connected.add(conn.to);
      } else if (conn.to === selectedSkill) {
        connected.add(conn.from);
      }
    });
    return connected;
  }, [selectedSkill]);

  // Memoize categories for performance
  const categories = useMemo(() => {
    const uniqueCategories = Array.from(new Set(skills.map(skill => skill.category)));
    return ['All', ...uniqueCategories];
  }, []);

  const handleSkillClick = useCallback((skillId: string) => {
    setSelectedSkill(selectedSkill === skillId ? null : skillId);
  }, [selectedSkill]);

  const handleCategoryChange = useCallback((category: string) => {
    setActiveCategory(category);
    setSelectedSkill(null);
  }, []);

  // Intersection Observer for performance
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.3 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section 
      ref={containerRef}
      className="py-24 bg-gradient-to-b from-muted/20 to-background relative overflow-hidden"
      id="skills"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div 
          className="w-full h-full"
          style={{
            backgroundImage: `radial-gradient(circle at 25% 25%, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '40px 40px'
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="gradient-text">Technical Skills</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Explore my technical expertise through this interactive skill map. 
            Click on any skill to see related technologies and proficiency levels.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          className="flex flex-wrap justify-center gap-3 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => handleCategoryChange(category)}
              className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === category
                  ? 'bg-primary text-primary-foreground shadow-lg'
                  : 'bg-muted/50 text-muted-foreground hover:bg-muted hover:text-foreground'
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Interactive Skill Map */}
        <motion.div
          className="relative bg-gradient-to-br from-muted/30 to-background/50 rounded-3xl p-8 backdrop-blur-sm border border-border/20 shadow-2xl"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isVisible ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <div className="relative w-full h-96 md:h-[500px] overflow-hidden rounded-2xl">
            {/* Connection Lines */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none">
              {connections.map((connection, index) => (
                <ConnectionLine
                  key={`${connection.from}-${connection.to}`}
                  connection={connection}
                  skills={filteredSkills}
                  isVisible={
                    isVisible &&
                    (selectedSkill === connection.from || 
                     selectedSkill === connection.to ||
                     selectedSkill === null)
                  }
                />
              ))}
            </svg>

            {/* Skill Nodes */}
            <AnimatePresence mode="wait">
              {filteredSkills.map((skill, index) => (
                <motion.div
                  key={skill.id}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0 }}
                  transition={{ 
                    duration: 0.4, 
                    delay: index * 0.1,
                    type: "spring",
                    stiffness: 200,
                    damping: 20
                  }}
                >
                  <SkillNode
                    skill={skill}
                    isSelected={selectedSkill === skill.id}
                    isConnected={connectedSkills.has(skill.id)}
                    onClick={() => handleSkillClick(skill.id)}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Selected Skill Details */}
          <AnimatePresence>
            {selectedSkill && (
              <motion.div
                className="mt-8 p-6 bg-card/80 backdrop-blur-sm rounded-2xl border border-border/20"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.3 }}
              >
                {(() => {
                  const skill = skills.find(s => s.id === selectedSkill);
                  if (!skill) return null;
                  
                  return (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="text-center md:text-left">
                        <h3 className="text-2xl font-bold mb-2 flex items-center gap-2">
                          <div className="relative w-8 h-8 flex items-center justify-center">
                            <div 
                              className="absolute inset-0 rounded-full"
                              style={{
                                backgroundColor: 'rgba(255, 255, 255, 0.9)',
                                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.2)'
                              }}
                            />
                            <img
                              src={skill.icon}
                              alt={skill.name}
                              className="relative w-7 h-7 object-contain z-10"
                              loading="lazy"
                              decoding="async"
                            />
                          </div>
                          {skill.name}
                        </h3>
                        <p className="text-muted-foreground">{skill.category}</p>
                      </div>
                      
                      <div className="text-center">
                        <div className="text-3xl font-bold text-primary mb-1">
                          {skill.level}%
                        </div>
                        <p className="text-sm text-muted-foreground">Proficiency</p>
                      </div>
                      
                      <div className="text-center md:text-right">
                        <div className="text-lg font-semibold mb-1">
                          {connectedSkills.size} Connected
                        </div>
                        <p className="text-sm text-muted-foreground">Related Skills</p>
                      </div>
                    </div>
                  );
                })()}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Instructions and Legend */}
          {!selectedSkill && (
            <motion.div
              className="text-center mt-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
            >
              <p className="text-sm text-muted-foreground mb-4">💡 Click on any skill to explore connections and see detailed information</p>
              
              {/* Connection Strength Legend */}
              <div className="flex flex-wrap justify-center gap-4 text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-0.5 bg-green-500 rounded"></div>
                  <span className="text-muted-foreground">Strong (8-10)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-0.5 bg-blue-500 rounded"></div>
                  <span className="text-muted-foreground">Medium (6-7)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-0.5 bg-yellow-500 rounded"></div>
                  <span className="text-muted-foreground">Weak (4-5)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-0.5 bg-white/50 rounded"></div>
                  <span className="text-muted-foreground">Very Weak (1-3)</span>
                </div>
              </div>
            </motion.div>
          )}
        </motion.div>

        {/* Skill Categories Overview */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          {categories.slice(1).map((category) => {
            const categorySkills = skills.filter(skill => skill.category === category);
            const avgLevel = Math.round(
              categorySkills.reduce((sum, skill) => sum + skill.level, 0) / categorySkills.length
            );
            
            return (
              <motion.div
                key={category}
                className="text-center p-6 bg-card/50 backdrop-blur-sm rounded-2xl border border-border/20 hover:border-primary/30 transition-all duration-300"
                whileHover={{ y: -5, scale: 1.02 }}
              >
                <h3 className="text-lg font-semibold mb-2">{category}</h3>
                <div className="text-2xl font-bold text-primary mb-1">{avgLevel}%</div>
                <p className="text-sm text-muted-foreground">{categorySkills.length} Skills</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};