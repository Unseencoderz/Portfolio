import React, { useState, useEffect, useRef } from 'react';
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
  { id: 'javascript', name: 'JavaScript', level: 95, category: 'Language', x: 200, y: 150, color: '#F7DF1E', icon: '🟨' },
  { id: 'python', name: 'Python', level: 85, category: 'Language', x: 350, y: 100, color: '#3776AB', icon: '�' },
  { id: 'cpp', name: 'C++', level: 80, category: 'Language', x: 100, y: 200, color: '#00599C', icon: '💻' },
  { id: 'java', name: 'Java', level: 70, category: 'Language', x: 300, y: 250, color: '#ED8B00', icon: '☕' },
  
  // Frontend Technologies
  { id: 'react', name: 'React', level: 95, category: 'Frontend', x: 500, y: 150, color: '#61DAFB', icon: '⚛️' },
  { id: 'nextjs', name: 'Next.js', level: 90, category: 'Frontend', x: 450, y: 250, color: '#000000', icon: '▲' },
  { id: 'vuejs', name: 'Vue.js', level: 85, category: 'Frontend', x: 600, y: 200, color: '#4FC08D', icon: '💚' },
  { id: 'tailwind', name: 'Tailwind CSS', level: 92, category: 'Frontend', x: 550, y: 300, color: '#06B6D4', icon: '�' },
  
  // Backend Technologies
  { id: 'nodejs', name: 'Node.js', level: 90, category: 'Backend', x: 150, y: 350, color: '#339933', icon: '�' },
  { id: 'express', name: 'Express.js', level: 85, category: 'Backend', x: 250, y: 300, color: '#000000', icon: '🚂' },
  
  // Databases
  { id: 'mongodb', name: 'MongoDB', level: 88, category: 'Database', x: 400, y: 350, color: '#47A248', icon: '🍃' },
  { id: 'firebase', name: 'Firebase', level: 85, category: 'Database', x: 50, y: 300, color: '#FFCA28', icon: '🔥' },
  
  // Tools & DevOps
  { id: 'git', name: 'Git', level: 95, category: 'Tools', x: 100, y: 100, color: '#F05032', icon: '📁' },
  { id: 'vscode', name: 'VS Code', level: 95, category: 'Tools', x: 450, y: 100, color: '#007ACC', icon: '⚡' },
  { id: 'netlify', name: 'Netlify', level: 80, category: 'DevOps', x: 350, y: 350, color: '#00C7B7', icon: '🌐' },
];

const connections: Connection[] = [
  { from: 'javascript', to: 'react', strength: 9 },
  { from: 'react', to: 'nextjs', strength: 8 },
  { from: 'react', to: 'vuejs', strength: 6 },
  { from: 'react', to: 'tailwind', strength: 8 },
  { from: 'javascript', to: 'nodejs', strength: 9 },
  { from: 'nodejs', to: 'express', strength: 9 },
  { from: 'nodejs', to: 'mongodb', strength: 8 },
  { from: 'mongodb', to: 'firebase', strength: 7 },
  { from: 'react', to: 'firebase', strength: 7 },
  { from: 'git', to: 'vscode', strength: 8 },
  { from: 'nodejs', to: 'netlify', strength: 6 },
  { from: 'python', to: 'cpp', strength: 5 },
  { from: 'javascript', to: 'python', strength: 6 },
];

const SkillNode: React.FC<{
  skill: Skill;
  isSelected: boolean;
  isConnected: boolean;
  onClick: () => void;
}> = ({ skill, isSelected, isConnected, onClick }) => {
  const size = 40 + (skill.level / 100) * 30;
  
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
    >
      {/* Node Circle */}
      <div
        className={`w-full h-full rounded-full border-2 flex items-center justify-center text-lg font-bold backdrop-blur-sm transition-all duration-300 ${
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
        <span className="text-white text-sm">{skill.icon}</span>
      </div>
      
      {/* Skill Name & Level */}
      <div className="absolute -bottom-12 left-1/2 transform -translate-x-1/2 text-center min-w-max">
        <div className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
          {skill.name}
        </div>
        <div className="text-xs text-muted-foreground">
          {skill.level}%
        </div>
      </div>
      
      {/* Progress Ring */}
      <div className="absolute inset-0 pointer-events-none">
        <svg className="w-full h-full transform -rotate-90">
          <circle
            cx="50%"
            cy="50%"
            r="47%"
            fill="none"
            stroke="rgba(255,255,255,0.2)"
            strokeWidth="2"
          />
          <circle
            cx="50%"
            cy="50%"
            r="47%"
            fill="none"
            stroke={skill.color}
            strokeWidth="2"
            strokeDasharray={`${(skill.level / 100) * 2 * Math.PI * (size * 0.47)} ${2 * Math.PI * (size * 0.47)}`}
            className="transition-all duration-500"
          />
        </svg>
      </div>
    </motion.div>
  );
};

const ConnectionLine: React.FC<{
  from: Skill;
  to: Skill;
  strength: number;
  isActive: boolean;
}> = ({ from, to, strength, isActive }) => {
  const opacity = isActive ? 0.8 : 0.3;
  const strokeWidth = Math.max(1, strength / 2);
  
  return (
    <motion.line
      x1={from.x}
      y1={from.y}
      x2={to.x}
      y2={to.y}
      stroke="url(#connectionGradient)"
      strokeWidth={strokeWidth}
      opacity={opacity}
      className="transition-all duration-300"
      animate={{
        opacity: isActive ? 0.8 : 0.2,
        strokeWidth: isActive ? strokeWidth * 1.5 : strokeWidth,
      }}
    />
  );
};

export const SkillMap: React.FC = () => {
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const [connectedSkills, setConnectedSkills] = useState<Set<string>>(new Set());
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (selectedSkill) {
      const connected = new Set<string>();
      connections.forEach(conn => {
        if (conn.from === selectedSkill) connected.add(conn.to);
        if (conn.to === selectedSkill) connected.add(conn.from);
      });
      setConnectedSkills(connected);
    } else {
      setConnectedSkills(new Set());
    }
  }, [selectedSkill]);

  const handleSkillClick = (skillId: string) => {
    setSelectedSkill(selectedSkill === skillId ? null : skillId);
  };

  const selectedSkillData = selectedSkill ? skills.find(s => s.id === selectedSkill) : null;

  return (
    <section className="py-24 bg-gradient-to-b from-muted/20 to-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-foreground via-primary to-foreground bg-clip-text text-transparent">
              Interactive Skill Map
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Explore my technical skills and see how they connect. Click on any skill to see related technologies!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Skill Map Canvas */}
          <div className="lg:col-span-2">
            <motion.div
              className="relative h-96 lg:h-[500px] bg-muted/20 rounded-2xl border border-border/20 overflow-hidden"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              {/* Connection Lines */}
              <svg
                ref={svgRef}
                className="absolute inset-0 w-full h-full pointer-events-none"
                style={{ zIndex: 1 }}
              >
                <defs>
                  <linearGradient id="connectionGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#8B5CF6" />
                    <stop offset="100%" stopColor="#3B82F6" />
                  </linearGradient>
                </defs>
                {connections.map((conn, index) => {
                  const fromSkill = skills.find(s => s.id === conn.from);
                  const toSkill = skills.find(s => s.id === conn.to);
                  if (!fromSkill || !toSkill) return null;
                  
                  const isActive = selectedSkill === conn.from || 
                                 selectedSkill === conn.to || 
                                 (!selectedSkill && true);
                  
                  return (
                    <ConnectionLine
                      key={index}
                      from={fromSkill}
                      to={toSkill}
                      strength={conn.strength}
                      isActive={isActive}
                    />
                  );
                })}
              </svg>

              {/* Skill Nodes */}
              <div className="absolute inset-0" style={{ zIndex: 2 }}>
                {skills.map((skill) => (
                  <SkillNode
                    key={skill.id}
                    skill={skill}
                    isSelected={selectedSkill === skill.id}
                    isConnected={connectedSkills.has(skill.id)}
                    onClick={() => handleSkillClick(skill.id)}
                  />
                ))}
              </div>

              {/* Background Grid */}
              <div 
                className="absolute inset-0 opacity-[0.03]"
                style={{
                  backgroundImage: `
                    linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
                  `,
                  backgroundSize: '20px 20px'
                }}
              />
            </motion.div>
          </div>

          {/* Skill Details Panel */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <AnimatePresence mode="wait">
              {selectedSkillData ? (
                <motion.div
                  key={selectedSkillData.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  className="p-6 bg-muted/30 rounded-2xl border border-border/20 backdrop-blur-sm"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div
                      className="w-12 h-12 rounded-full flex items-center justify-center text-xl"
                      style={{ backgroundColor: selectedSkillData.color + '80' }}
                    >
                      {selectedSkillData.icon}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold">{selectedSkillData.name}</h3>
                      <p className="text-sm text-muted-foreground">{selectedSkillData.category}</p>
                    </div>
                  </div>

                  <div className="mb-6">
                    <div className="flex justify-between text-sm mb-2">
                      <span>Proficiency Level</span>
                      <span className="font-semibold">{selectedSkillData.level}%</span>
                    </div>
                    <div className="w-full h-2 bg-muted/50 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full rounded-full"
                        style={{ backgroundColor: selectedSkillData.color }}
                        initial={{ width: 0 }}
                        animate={{ width: `${selectedSkillData.level}%` }}
                        transition={{ duration: 1, ease: "easeOut" }}
                      />
                    </div>
                  </div>

                  <div>
                    <h4 className="text-sm font-semibold mb-2">Connected Skills:</h4>
                    <div className="flex flex-wrap gap-2">
                      {Array.from(connectedSkills).map(skillId => {
                        const skill = skills.find(s => s.id === skillId);
                        return skill ? (
                          <span
                            key={skillId}
                            className="px-2 py-1 text-xs bg-primary/10 text-primary rounded-full border border-primary/20"
                          >
                            {skill.icon} {skill.name}
                          </span>
                        ) : null;
                      })}
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="p-6 bg-muted/20 rounded-2xl border border-border/20 text-center"
                >
                  <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
                    <span className="text-2xl">🎯</span>
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Explore My Skills</h3>
                  <p className="text-muted-foreground text-sm">
                    Click on any skill node to see details and connected technologies
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Skill Categories */}
            <div className="space-y-3">
              <h4 className="text-sm font-semibold text-muted-foreground">Skill Categories:</h4>
              {['Language', 'Frontend', 'Backend', 'Database', 'Tools', 'DevOps'].map(category => {
                const categorySkills = skills.filter(s => s.category === category);
                const avgLevel = categorySkills.reduce((sum, s) => sum + s.level, 0) / categorySkills.length;
                
                return (
                  <div key={category} className="flex items-center gap-3">
                    <span className="text-xs text-muted-foreground min-w-[80px]">{category}</span>
                    <div className="flex-1 h-1 bg-muted/50 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-primary to-blue-500 rounded-full"
                        style={{ width: `${avgLevel}%` }}
                      />
                    </div>
                    <span className="text-xs text-muted-foreground">{Math.round(avgLevel)}%</span>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Instructions */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <p className="text-muted-foreground">
            💡 Click on any skill to see its connections and proficiency level
          </p>
        </motion.div>
      </div>
    </section>
  );
};