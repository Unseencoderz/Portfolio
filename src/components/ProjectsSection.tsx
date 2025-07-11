import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Github, ExternalLink, Eye, Calendar, Code, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useInView } from 'react-intersection-observer';
import Tilt from 'react-parallax-tilt';

const projects = [
  {
    id: 1,
    title: "AI-Powered E-Commerce Platform",
    description: "A cutting-edge e-commerce platform with AI-driven recommendations, real-time analytics, and seamless user experience.",
    longDescription: "Built with Next.js, TypeScript, and TensorFlow.js, this platform revolutionizes online shopping with personalized AI recommendations, predictive analytics, and an intuitive interface that adapts to user behavior.",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=500&fit=crop",
    tech: ["Next.js", "TypeScript", "TensorFlow.js", "PostgreSQL", "Stripe"],
    category: "Full-Stack",
    status: "Live",
    year: "2024",
    github: "https://github.com",
    live: "https://example.com",
    featured: true,
    stats: {
      views: "15.2K",
      stars: "342",
      users: "2.1K"
    }
  },
  {
    id: 2,
    title: "3D Portfolio Showcase",
    description: "An immersive 3D portfolio website featuring WebGL animations, particle systems, and interactive storytelling.",
    longDescription: "Created using Three.js and React Three Fiber, this portfolio pushes the boundaries of web experiences with real-time 3D rendering, physics simulations, and dynamic lighting effects.",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&h=500&fit=crop",
    tech: ["React", "Three.js", "WebGL", "GLSL", "Blender"],
    category: "Frontend",
    status: "Live",
    year: "2024",
    github: "https://github.com",
    live: "https://example.com",
    featured: true,
    stats: {
      views: "8.7K",
      stars: "156",
      users: "890"
    }
  },
  {
    id: 3,
    title: "Real-Time Chat Application",
    description: "A modern chat platform with end-to-end encryption, voice/video calls, and advanced collaboration features.",
    longDescription: "Developed with React, Node.js, and WebRTC, this application provides secure communication with features like file sharing, screen sharing, and integration with popular productivity tools.",
    image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&h=500&fit=crop",
    tech: ["React", "Node.js", "Socket.io", "WebRTC", "MongoDB"],
    category: "Full-Stack",
    status: "In Development",
    year: "2024",
    github: "https://github.com",
    live: null,
    featured: false,
    stats: {
      views: "5.3K",
      stars: "89",
      users: "450"
    }
  },
  {
    id: 4,
    title: "Machine Learning Dashboard",
    description: "An interactive dashboard for data visualization and machine learning model performance tracking.",
    longDescription: "Built with Python, FastAPI, and React, this dashboard provides real-time insights into ML model performance with beautiful visualizations and predictive analytics capabilities.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop",
    tech: ["Python", "FastAPI", "React", "D3.js", "TensorFlow"],
    category: "Data Science",
    status: "Live",
    year: "2023",
    github: "https://github.com",
    live: "https://example.com",
    featured: false,
    stats: {
      views: "12.1K",
      stars: "267",
      users: "1.5K"
    }
  },
  {
    id: 5,
    title: "Mobile Fitness Tracker",
    description: "A comprehensive fitness tracking app with AI-powered workout recommendations and social features.",
    longDescription: "Developed using React Native and Firebase, this app combines fitness tracking with social networking, offering personalized workout plans powered by machine learning algorithms.",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=500&fit=crop",
    tech: ["React Native", "Firebase", "TensorFlow", "Redux", "Expo"],
    category: "Mobile",
    status: "Live",
    year: "2023",
    github: "https://github.com",
    live: "https://example.com",
    featured: true,
    stats: {
      views: "9.8K",
      stars: "203",
      users: "3.2K"
    }
  }
];

const categories = ["All", "Full-Stack", "Frontend", "Mobile", "Data Science"];

export const ProjectsSection = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true
  });

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]));
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]));

  const filteredProjects = selectedCategory === "All" 
    ? projects 
    : projects.filter(project => project.category === selectedCategory);

  const handleProjectClick = (project: typeof projects[0]) => {
    setSelectedProject(project);
  };

  const nextProject = () => {
    setCurrentIndex((prev) => (prev + 1) % filteredProjects.length);
  };

  const prevProject = () => {
    setCurrentIndex((prev) => (prev - 1 + filteredProjects.length) % filteredProjects.length);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    
    const rect = containerRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    mouseX.set((e.clientX - centerX) / rect.width);
    mouseY.set((e.clientY - centerY) / rect.height);
  };

  return (
    <section id="projects" className="py-20 bg-muted/20 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          ref={ref}
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="inline-block px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-4"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            ✨ Featured Work
          </motion.div>
          
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-foreground via-primary to-foreground bg-clip-text text-transparent">
              My Projects
            </span>
          </h2>
          
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A collection of projects that showcase my passion for creating innovative, 
            user-centered digital experiences with cutting-edge technologies.
          </p>
        </motion.div>

        {/* Category Filters */}
        <motion.div
          className="flex flex-wrap justify-center gap-3 mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          {categories.map((category, index) => (
            <motion.button
              key={category}
              onClick={() => {
                setSelectedCategory(category);
                setCurrentIndex(0);
              }}
              className={`px-6 py-3 rounded-full border transition-all duration-300 ${
                selectedCategory === category
                  ? 'bg-primary text-primary-foreground border-primary shadow-lg shadow-primary/25'
                  : 'bg-background/80 backdrop-blur-sm border-border/40 hover:border-primary/40 hover:bg-muted/50'
              }`}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.5 + index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* 3D Project Carousel */}
        <motion.div
          ref={containerRef}
          className="relative h-[600px] perspective-1000"
          onMouseMove={handleMouseMove}
          onMouseLeave={() => {
            mouseX.set(0);
            mouseY.set(0);
          }}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          <div className="absolute inset-0 flex items-center justify-center">
            <AnimatePresence mode="wait">
              {filteredProjects.map((project, index) => {
                const offset = index - currentIndex;
                const absOffset = Math.abs(offset);
                
                if (absOffset > 2) return null;

                return (
                  <motion.div
                    key={`${project.id}-${selectedCategory}`}
                    className="absolute w-80 h-96 cursor-pointer"
                    style={{
                      rotateX,
                      rotateY,
                      zIndex: 3 - absOffset,
                    }}
                    initial={{ 
                      x: offset * 300,
                      scale: 0.8 - absOffset * 0.1,
                      opacity: 0,
                      rotateY: offset * 15,
                    }}
                    animate={{ 
                      x: offset * 300,
                      scale: 0.9 - absOffset * 0.1,
                      opacity: absOffset === 0 ? 1 : 0.7 - absOffset * 0.2,
                      rotateY: offset * 15,
                    }}
                    exit={{ 
                      opacity: 0,
                      scale: 0.6,
                      transition: { duration: 0.3 }
                    }}
                    transition={{ 
                      duration: 0.6,
                      ease: "easeOut"
                    }}
                    onClick={() => absOffset === 0 && handleProjectClick(project)}
                    whileHover={absOffset === 0 ? { 
                      scale: 0.95,
                      rotateY: 5,
                      transition: { duration: 0.3 }
                    } : {}}
                  >
                    <Tilt
                      tiltMaxAngleX={absOffset === 0 ? 15 : 5}
                      tiltMaxAngleY={absOffset === 0 ? 15 : 5}
                      perspective={1000}
                      transitionSpeed={1000}
                      gyroscope={true}
                      glareEnable={true}
                      glareMaxOpacity={0.2}
                      glareColor="#ffffff"
                      glarePosition="all"
                      glareBorderRadius="20px"
                    >
                      <div className="w-full h-full bg-background/80 backdrop-blur-xl rounded-2xl border border-border/20 overflow-hidden shadow-2xl">
                        {/* Project Image */}
                        <div className="relative h-48 overflow-hidden">
                          <img 
                            src={project.image} 
                            alt={project.title}
                            className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                          />
                          
                          {/* Status Badge */}
                          <div className="absolute top-4 right-4">
                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                              project.status === 'Live' 
                                ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                                : 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30'
                            }`}>
                              {project.status}
                            </span>
                          </div>

                          {/* Overlay on hover */}
                          <div className="absolute inset-0 bg-black/50 opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                            <div className="flex space-x-4">
                              {project.github && (
                                <motion.a
                                  href={project.github}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30"
                                  whileHover={{ scale: 1.1 }}
                                  whileTap={{ scale: 0.9 }}
                                  onClick={(e) => e.stopPropagation()}
                                >
                                  <Github className="w-5 h-5" />
                                </motion.a>
                              )}
                              {project.live && (
                                <motion.a
                                  href={project.live}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30"
                                  whileHover={{ scale: 1.1 }}
                                  whileTap={{ scale: 0.9 }}
                                  onClick={(e) => e.stopPropagation()}
                                >
                                  <ExternalLink className="w-5 h-5" />
                                </motion.a>
                              )}
                            </div>
                          </div>
                        </div>

                        {/* Project Content */}
                        <div className="p-6">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm text-primary font-medium">{project.category}</span>
                            <span className="text-sm text-muted-foreground">{project.year}</span>
                          </div>
                          
                          <h3 className="text-xl font-semibold mb-2 line-clamp-2">{project.title}</h3>
                          <p className="text-muted-foreground text-sm mb-4 line-clamp-3">{project.description}</p>
                          
                          {/* Tech Stack */}
                          <div className="flex flex-wrap gap-1 mb-4">
                            {project.tech.slice(0, 3).map((tech) => (
                              <span 
                                key={tech}
                                className="px-2 py-1 bg-muted/50 text-xs rounded-full text-muted-foreground"
                              >
                                {tech}
                              </span>
                            ))}
                            {project.tech.length > 3 && (
                              <span className="px-2 py-1 bg-muted/50 text-xs rounded-full text-muted-foreground">
                                +{project.tech.length - 3}
                              </span>
                            )}
                          </div>

                          {/* Stats */}
                          <div className="flex items-center justify-between text-xs text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <Eye className="w-3 h-3" />
                              <span>{project.stats.views}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Github className="w-3 h-3" />
                              <span>{project.stats.stars}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Users className="w-3 h-3" />
                              <span>{project.stats.users}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </Tilt>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevProject}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-background/80 backdrop-blur-sm border border-border/40 rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary/40 transition-all duration-300 z-10"
            disabled={filteredProjects.length <= 1}
          >
            <motion.div
              whileHover={{ x: -2 }}
              whileTap={{ scale: 0.9 }}
            >
              ←
            </motion.div>
          </button>

          <button
            onClick={nextProject}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-background/80 backdrop-blur-sm border border-border/40 rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary/40 transition-all duration-300 z-10"
            disabled={filteredProjects.length <= 1}
          >
            <motion.div
              whileHover={{ x: 2 }}
              whileTap={{ scale: 0.9 }}
            >
              →
            </motion.div>
          </button>

          {/* Project Indicators */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
            {filteredProjects.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex 
                    ? 'bg-primary w-6' 
                    : 'bg-muted-foreground/30 hover:bg-muted-foreground/60'
                }`}
              />
            ))}
          </div>
        </motion.div>

        {/* View All Projects Button */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          <Button 
            size="lg"
            variant="outline"
            className="text-lg px-8 py-6 border-border/40 hover:bg-muted/50 group"
          >
            <span className="flex items-center gap-2">
              View All Projects
              <ExternalLink className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </span>
          </Button>
        </motion.div>
      </div>

      {/* Project Detail Modal would go here */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              className="bg-background border border-border/20 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal content would go here */}
              <div className="p-8">
                <h3 className="text-2xl font-bold mb-4">{selectedProject.title}</h3>
                <p className="text-muted-foreground">{selectedProject.longDescription}</p>
                <div className="mt-6 flex gap-4">
                  <Button onClick={() => setSelectedProject(null)}>
                    Close
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
