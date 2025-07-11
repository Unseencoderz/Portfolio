import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, Monitor, Smartphone } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface Project {
  id: number;
  title: string;
  description: string;
  tech: string[];
  githubUrl: string;
  liveUrl: string;
  color: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: "ChargeEase - EV Charging Platform",
    description: "Comprehensive web platform to locate and manage EV charging stations with real-time slot booking and availability status",
    tech: ["MERN Stack", "WebSockets", "Tailwind CSS", "Firebase"],
    githubUrl: "https://github.com/Unseencoderz/chargeease",
    liveUrl: "https://chargease.netlify.app/",
    color: "#3B82F6"
  },
  {
    id: 2,
    title: "Realtime Multiplayer Game",
    description: "4-in-a-row online game with real-time multiplayer functionality and integrated chat system",
    tech: ["React", "Node.js", "Socket.io", "MongoDB"],
    githubUrl: "https://github.com/Unseencoderz/Gaming-website",
    liveUrl: "https://keen-hummingbird-2290d8.netlify.app/",
    color: "#8B5CF6"
  },
  {
    id: 3,
    title: "DevStream - Dev Project Showcase",
    description: "Collaborative platform for developers to showcase projects, connect via real-time chat, and receive feedback",
    tech: ["MERN Stack", "Socket.io", "Firebase"],
    githubUrl: "https://github.com/Unseencoderz/devstream",
    liveUrl: "https://devstream.lovable.app/",
    color: "#10B981"
  },
  {
    id: 4,
    title: "Study Companion",
    description: "Cross-platform study management app with schedule synchronization, progress tracking, and smart reminders",
    tech: ["React", "MongoDB", "Kotlin", "Firebase"],
    githubUrl: "https://github.com/Unseencoderz/Study-Companion",
    liveUrl: "https://cse-aktu-exam.netlify.app/",
    color: "#F59E0B"
  }
];

export const ProjectShowcaseFallback: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(projects[0]);

  return (
    <section className="py-24 bg-gradient-to-b from-background to-muted/20">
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
              Featured Projects
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Explore my latest projects and the technologies I've used to build them.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Project Navigation */}
          <motion.div
            className="space-y-4"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                className={`p-6 rounded-2xl border cursor-pointer transition-all duration-300 ${
                  selectedProject?.id === project.id
                    ? 'bg-muted/30 border-primary/40 shadow-lg'
                    : 'bg-muted/10 border-border/20 hover:bg-muted/20 hover:border-border/40'
                }`}
                onClick={() => setSelectedProject(project)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="flex items-center gap-4">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg"
                    style={{ backgroundColor: project.color }}
                  >
                    {project.id}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold mb-1">{project.title}</h3>
                    <p className="text-muted-foreground text-sm line-clamp-2">
                      {project.description}
                    </p>
                  </div>
                  {selectedProject?.id === project.id && (
                    <motion.div
                      className="w-2 h-2 rounded-full bg-primary"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.2 }}
                    />
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Project Details */}
          <motion.div
            className="sticky top-8"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <AnimatePresence mode="wait">
              {selectedProject && (
                <motion.div
                  key={selectedProject.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5 }}
                  className="p-8 bg-muted/30 rounded-2xl border border-border/20 backdrop-blur-sm"
                >
                  {/* Project Header */}
                  <div className="flex items-center gap-4 mb-6">
                    <div
                      className="w-16 h-16 rounded-2xl flex items-center justify-center text-white font-bold text-2xl"
                      style={{ backgroundColor: selectedProject.color }}
                    >
                      {selectedProject.id}
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold mb-1">{selectedProject.title}</h3>
                      <p className="text-muted-foreground">Featured Project</p>
                    </div>
                  </div>

                  {/* Project Description */}
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {selectedProject.description}
                  </p>

                  {/* Technologies */}
                  <div className="mb-8">
                    <h4 className="text-sm font-semibold text-muted-foreground mb-3">Technologies Used:</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.tech.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 text-sm bg-primary/10 text-primary rounded-full border border-primary/20"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Project Actions */}
                  <div className="flex gap-4">
                    <Button
                      asChild
                      className="flex-1"
                      style={{ backgroundColor: selectedProject.color }}
                    >
                      <a
                        href={selectedProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2"
                      >
                        <ExternalLink className="w-4 h-4" />
                        Live Demo
                      </a>
                    </Button>
                    
                    <Button
                      variant="outline"
                      asChild
                      className="flex-1"
                    >
                      <a
                        href={selectedProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2"
                      >
                        <Github className="w-4 h-4" />
                        Source Code
                      </a>
                    </Button>
                  </div>

                  {/* Features */}
                  <div className="mt-8 pt-6 border-t border-border/20">
                    <h4 className="text-sm font-semibold text-muted-foreground mb-3">Key Features:</h4>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Monitor className="w-4 h-4" />
                        Responsive Design
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Smartphone className="w-4 h-4" />
                        Mobile Optimized
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <p className="text-muted-foreground mb-4">
            Interested in working together?
          </p>
          <Button size="lg" className="px-8">
            Get In Touch
          </Button>
        </motion.div>
      </div>
    </section>
  );
};