import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Github, ExternalLink, Eye, Calendar, Code, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useInView } from 'react-intersection-observer';
import Tilt from 'react-parallax-tilt';

const projects = [
  {
    id: 1,
    title: "ChargeEase - EV Charging Platform",
    description: "Comprehensive web platform to locate and manage EV charging stations with real-time slot booking and availability status.",
    longDescription: "ChargeEase revolutionizes electric vehicle charging infrastructure by providing a seamless platform for locating, booking, and managing EV charging stations. Built with the MERN stack, it features real-time availability tracking, secure payment integration, and user-friendly interface for both station owners and EV drivers.",
    image: "https://images.unsplash.com/photo-1593941707882-a5bac6861d75?w=800&h=500&fit=crop",
    tech: ["MERN Stack", "WebSockets", "Tailwind CSS", "Firebase"],
    category: "Full-Stack",
    status: "Live",
    year: "2024",
    github: "https://github.com/Unseencoderz/chargeease",
    live: "https://chargease.netlify.app/",
    featured: true,
    stats: {
      views: "8.5K",
      stars: "67",
      users: "1.2K"
    }
  },
  {
    id: 2,
    title: "Realtime Multiplayer Game",
    description: "4-in-a-row online game with real-time multiplayer functionality and integrated chat system for seamless gaming experience.",
    longDescription: "An engaging multiplayer gaming platform featuring the classic 4-in-a-row game with real-time synchronization. Players can compete online with integrated chat functionality, making gaming social and interactive. Built with modern web technologies for smooth, lag-free gameplay.",
    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&h=500&fit=crop",
    tech: ["React", "Node.js", "Socket.io", "MongoDB"],
    category: "Full-Stack",
    status: "Live",
    year: "2024",
    github: "https://github.com/Unseencoderz/Gaming-website",
    live: "https://keen-hummingbird-2290d8.netlify.app/",
    featured: true,
    stats: {
      views: "6.3K",
      stars: "45",
      users: "890"
    }
  },
  {
    id: 3,
    title: "DevStream - Dev Project Showcase",
    description: "Collaborative platform for developers to showcase projects, connect via real-time chat, and receive feedback from the community.",
    longDescription: "DevStream creates a vibrant ecosystem where developers can showcase their projects, collaborate in real-time, and build meaningful connections. With integrated chat functionality and project feedback systems, it serves as a comprehensive platform for the developer community to grow and learn together.",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=500&fit=crop",
    tech: ["MERN Stack", "Socket.io", "Firebase"],
    category: "Full-Stack",
    status: "Live",
    year: "2024",
    github: "https://github.com/Unseencoderz/devstream",
    live: "https://devstream.lovable.app/",
    featured: false,
    stats: {
      views: "4.7K",
      stars: "38",
      users: "650"
    }
  },
  {
    id: 4,
    title: "Study Companion",
    description: "Cross-platform study management app with schedule synchronization, progress tracking, and smart reminders for students.",
    longDescription: "A comprehensive study management solution that helps students organize their academic life efficiently. Features include cross-platform synchronization, intelligent progress tracking, smart reminders, and personalized study schedules. Perfect for students looking to optimize their learning experience.",
    image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800&h=500&fit=crop",
    tech: ["React", "MongoDB", "Kotlin", "Firebase"],
    category: "Mobile",
    status: "Live",
    year: "2023",
    github: "https://github.com/Unseencoderz/Study-Companion",
    live: "https://cse-aktu-exam.netlify.app/",
    featured: false,
    stats: {
      views: "5.9K",
      stars: "52",
      users: "1.1K"
    }
  },
  {
    id: 5,
    title: "Portfolio Website",
    description: "Modern portfolio website with 3D animations, glassmorphism effects, and interactive features to showcase development skills.",
    longDescription: "A stunning portfolio website built with React, TypeScript, and Framer Motion. Features include 3D animations, glassmorphism UI, dark/light mode, interactive skill maps, and responsive design. Showcases modern web development techniques and best practices.",
    image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&h=500&fit=crop",
    tech: ["React", "TypeScript", "Framer Motion", "Tailwind CSS"],
    category: "Full-Stack",
    status: "Live",
    year: "2024",
    github: "https://github.com/Unseencoderz/glitch-dream-portal",
    live: "https://sahil-gautam-portfolio.netlify.app/",
    featured: true,
    stats: {
      views: "3.2K",
      stars: "28",
      users: "540"
    }
  },
  {
    id: 6,
    title: "E-Commerce Mobile App",
    description: "Cross-platform e-commerce mobile application with payment integration, real-time notifications, and modern UI/UX design.",
    longDescription: "A comprehensive e-commerce mobile application built with React Native. Features include product catalog, shopping cart, secure payment integration, push notifications, user authentication, and order tracking. Optimized for both iOS and Android platforms.",
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&h=500&fit=crop",
    tech: ["React Native", "Redux", "Firebase", "Stripe API"],
    category: "Mobile",
    status: "In Development",
    year: "2024",
    github: "https://github.com/Unseencoderz/ecommerce-app",
    live: null,
    featured: false,
    stats: {
      views: "2.8K",
      stars: "35",
      users: "420"
    }
  },
  {
    id: 7,
    title: "AI Blog Generator",
    description: "AI-powered blog content generator with natural language processing, SEO optimization, and automated publishing capabilities.",
    longDescription: "An intelligent blog generation platform that uses AI to create engaging content. Features include topic suggestion, SEO optimization, content scheduling, plagiarism detection, and multi-platform publishing. Perfect for content creators and marketing teams.",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=500&fit=crop",
    tech: ["Python", "OpenAI API", "Django", "PostgreSQL"],
    category: "AI/ML",
    status: "Live",
    year: "2024",
    github: "https://github.com/Unseencoderz/ai-blog-generator",
    live: "https://ai-blog-gen.herokuapp.com/",
    featured: false,
    stats: {
      views: "4.1K",
      stars: "43",
      users: "680"
    }
  },
  {
    id: 8,
    title: "Task Management App",
    description: "Collaborative task management platform with real-time updates, team collaboration, and progress tracking features.",
    longDescription: "A comprehensive task management solution designed for teams and individuals. Features include real-time collaboration, task assignment, progress tracking, deadline management, and team communication tools. Built with modern web technologies for seamless user experience.",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=500&fit=crop",
    tech: ["React", "Node.js", "Socket.io", "MongoDB"],
    category: "Full-Stack",
    status: "Live",
    year: "2024",
    github: "https://github.com/Unseencoderz/task-manager",
    live: "https://task-manager-app.netlify.app/",
    featured: true,
    stats: {
      views: "3.8K",
      stars: "29",
      users: "520"
    }
  },
  {
    id: 9,
    title: "Weather Dashboard",
    description: "Real-time weather application with location-based forecasts, interactive maps, and detailed meteorological data.",
    longDescription: "A comprehensive weather dashboard that provides real-time weather information, forecasts, and interactive maps. Features include location-based weather data, hourly and daily forecasts, weather alerts, and beautiful visualizations. Perfect for weather enthusiasts and travelers.",
    image: "https://images.unsplash.com/photo-1592210454359-9043f067919b?w=800&h=500&fit=crop",
    tech: ["React", "TypeScript", "Weather API", "Chart.js"],
    category: "Full-Stack",
    status: "Live",
    year: "2024",
    github: "https://github.com/Unseencoderz/weather-dashboard",
    live: "https://weather-dashboard-app.netlify.app/",
    featured: false,
    stats: {
      views: "2.9K",
      stars: "31",
      users: "450"
    }
  },
  {
    id: 10,
    title: "Recipe Finder",
    description: "Smart recipe discovery app with ingredient-based search, nutritional information, and personalized recommendations.",
    longDescription: "An intelligent recipe discovery platform that helps users find recipes based on available ingredients, dietary preferences, and nutritional requirements. Features include ingredient-based search, nutritional analysis, meal planning, and personalized recommendations based on user preferences.",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=800&h=500&fit=crop",
    tech: ["React Native", "Firebase", "Nutrition API", "Redux"],
    category: "Mobile",
    status: "Live",
    year: "2024",
    github: "https://github.com/Unseencoderz/recipe-finder",
    live: "https://recipe-finder-app.netlify.app/",
    featured: false,
    stats: {
      views: "2.5K",
      stars: "26",
      users: "380"
    }
  }
];

const categories = ["All", "Full-Stack", "Mobile", "AI/ML"];

export const ProjectsSection = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoSliding, setIsAutoSliding] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true
  });

  const filteredProjects = selectedCategory === "All" 
    ? projects 
    : projects.filter(project => project.category === selectedCategory);

  // Auto-slide effect
  useEffect(() => {
    if (!isAutoSliding || !inView) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % filteredProjects.length);
    }, 4000); // Change slide every 4 seconds

    return () => clearInterval(interval);
  }, [isAutoSliding, inView, filteredProjects.length]);

  // Pause auto-slide on hover
  const handleMouseEnter = () => setIsAutoSliding(false);
  const handleMouseLeave = () => setIsAutoSliding(true);

  const handleProjectClick = (project: typeof projects[0]) => {
    setSelectedProject(project);
  };

  const nextProject = () => {
    setCurrentIndex((prev) => (prev + 1) % filteredProjects.length);
  };

  const prevProject = () => {
    setCurrentIndex((prev) => (prev - 1 + filteredProjects.length) % filteredProjects.length);
  };

  // Removed mouse move handler for rotation effects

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
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6, duration: 0.8 }}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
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
                      zIndex: 3 - absOffset,
                    }}
                    initial={{ 
                      x: offset * 300,
                      scale: 0.8 - absOffset * 0.1,
                      opacity: 0,
                    }}
                    animate={{ 
                      x: offset * 300,
                      scale: 0.9 - absOffset * 0.1,
                      opacity: absOffset === 0 ? 1 : 0.7 - absOffset * 0.2,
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
