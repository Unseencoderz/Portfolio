import React, { useState, useRef, useEffect, useMemo, useCallback } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Github, ExternalLink, Eye, Calendar, Code, Users, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useInView } from 'react-intersection-observer';
import Tilt from 'react-parallax-tilt';
import { useOptimizedImageLoading } from '@/hooks/use-performance';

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
  }
];

const categories = ["All", "Full-Stack", "Mobile", "AI/ML"];

// Memoized Project Card Component
const ProjectCard = React.memo<{
  project: typeof projects[0];
  index: number;
  isSelected: boolean;
  onSelect: (project: typeof projects[0]) => void;
}>(({ project, index, isSelected, onSelect }) => {
  const { getOptimizedImageUrl } = useOptimizedImageLoading();
  const [imageLoaded, setImageLoaded] = useState(false);
  
  const optimizedImageUrl = useMemo(
    () => getOptimizedImageUrl(project.image, 800, 500),
    [project.image, getOptimizedImageUrl]
  );

  const handleImageLoad = useCallback(() => {
    setImageLoaded(true);
  }, []);

  const handleSelect = useCallback(() => {
    onSelect(project);
  }, [project, onSelect]);

  return (
    <motion.div
      className="group relative"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
    >
      <Tilt
        tiltMaxAngleX={5}
        tiltMaxAngleY={5}
        perspective={1000}
        transitionSpeed={1000}
        gyroscope={false} // Disable gyroscope for better mobile performance
      >
        <div className="relative bg-card/80 backdrop-blur-sm rounded-2xl overflow-hidden border border-border/20 hover:border-primary/30 transition-all duration-300 group-hover:shadow-2xl group-hover:shadow-primary/10">
          {/* Project Image */}
          <div className="relative h-48 sm:h-56 overflow-hidden">
            {!imageLoaded && (
              <div className="absolute inset-0 bg-muted/50 animate-pulse" />
            )}
            <img
              src={optimizedImageUrl}
              alt={project.title}
              className={`w-full h-full object-cover transition-all duration-700 group-hover:scale-110 ${
                imageLoaded ? 'opacity-100' : 'opacity-0'
              }`}
              loading="lazy"
              decoding="async"
              onLoad={handleImageLoad}
            />
            
            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            
            {/* Status Badge */}
            <div className="absolute top-4 left-4">
              <span className="px-3 py-1 bg-green-500/90 text-white text-xs font-medium rounded-full backdrop-blur-sm">
                {project.status}
              </span>
            </div>
            
            {/* Quick Actions */}
            <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <Button
                size="sm"
                variant="secondary"
                className="h-8 w-8 p-0 bg-white/90 hover:bg-white text-black"
                onClick={(e) => {
                  e.stopPropagation();
                  window.open(project.github, '_blank');
                }}
                aria-label="View GitHub"
              >
                <Github className="h-4 w-4" />
              </Button>
              <Button
                size="sm"
                variant="secondary"
                className="h-8 w-8 p-0 bg-white/90 hover:bg-white text-black"
                onClick={(e) => {
                  e.stopPropagation();
                  window.open(project.live, '_blank');
                }}
                aria-label="View Live Demo"
              >
                <ExternalLink className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Project Info */}
          <div className="p-6">
            <div className="flex items-start justify-between mb-3">
              <h3 className="text-xl font-bold group-hover:text-primary transition-colors duration-300 line-clamp-2">
                {project.title}
              </h3>
              <span className="text-sm text-muted-foreground ml-2 flex-shrink-0">
                {project.year}
              </span>
            </div>
            
            <p className="text-muted-foreground text-sm mb-4 line-clamp-3 leading-relaxed">
              {project.description}
            </p>
            
            {/* Tech Stack */}
            <div className="flex flex-wrap gap-2 mb-4">
              {project.tech.slice(0, 3).map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 bg-primary/10 text-primary text-xs rounded-full border border-primary/20"
                >
                  {tech}
                </span>
              ))}
              {project.tech.length > 3 && (
                <span className="px-3 py-1 bg-muted/50 text-muted-foreground text-xs rounded-full">
                  +{project.tech.length - 3} more
                </span>
              )}
            </div>
            
            {/* Project Stats */}
            <div className="flex items-center justify-between text-xs text-muted-foreground mb-4">
              <div className="flex items-center gap-1">
                <Eye className="h-3 w-3" />
                <span>{project.stats.views}</span>
              </div>
              <div className="flex items-center gap-1">
                <Github className="h-3 w-3" />
                <span>{project.stats.stars}</span>
              </div>
              <div className="flex items-center gap-1">
                <Users className="h-3 w-3" />
                <span>{project.stats.users}</span>
              </div>
            </div>
            
            {/* Action Button */}
            <Button
              onClick={handleSelect}
              variant="outline"
              className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300"
            >
              Learn More
              <Eye className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </Tilt>
    </motion.div>
  );
});

ProjectCard.displayName = 'ProjectCard';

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

  // Memoize filtered projects
  const filteredProjects = useMemo(() => {
    return selectedCategory === "All" 
      ? projects 
      : projects.filter(project => project.category === selectedCategory);
  }, [selectedCategory]);

  // Auto-slide functionality with performance optimization
  useEffect(() => {
    if (!isAutoSliding || !inView) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % filteredProjects.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoSliding, inView, filteredProjects.length]);

  const handleCategoryChange = useCallback((category: string) => {
    setSelectedCategory(category);
    setCurrentIndex(0);
  }, []);

  const handleProjectSelect = useCallback((project: typeof projects[0]) => {
    setSelectedProject(project);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedProject(null);
  }, []);

  return (
    <section 
      ref={ref}
      className="py-24 bg-gradient-to-b from-background to-muted/20 relative overflow-hidden"
      id="projects"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div 
          className="w-full h-full"
          style={{
            backgroundImage: `radial-gradient(circle at 50% 50%, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '30px 30px'
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="gradient-text">Featured Projects</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Explore my latest work and see how I bring ideas to life through code.
            Each project represents a unique challenge and creative solution.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          className="flex flex-wrap justify-center gap-3 mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => handleCategoryChange(category)}
              className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                selectedCategory === category
                  ? 'bg-primary text-primary-foreground shadow-lg'
                  : 'bg-muted/50 text-muted-foreground hover:bg-muted hover:text-foreground'
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              isSelected={selectedProject?.id === project.id}
              onSelect={handleProjectSelect}
            />
          ))}
        </div>

        {/* Featured Projects Carousel */}
        <motion.div
          className="mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h3 className="text-2xl font-bold text-center mb-8">Featured Highlights</h3>
          
          <div className="relative">
            <div className="overflow-hidden rounded-2xl">
              <motion.div
                className="flex transition-transform duration-500 ease-in-out"
                style={{
                  transform: `translateX(-${currentIndex * 100}%)`,
                }}
                onMouseEnter={() => setIsAutoSliding(false)}
                onMouseLeave={() => setIsAutoSliding(true)}
              >
                {filteredProjects.map((project) => (
                  <div key={project.id} className="w-full flex-shrink-0">
                    <div className="bg-card/50 backdrop-blur-sm p-8 border border-border/20 mx-2">
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                        <div>
                          <h4 className="text-2xl font-bold mb-4">{project.title}</h4>
                          <p className="text-muted-foreground mb-6 leading-relaxed">
                            {project.longDescription}
                          </p>
                          
                          <div className="flex flex-wrap gap-2 mb-6">
                            {project.tech.map((tech) => (
                              <span
                                key={tech}
                                className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full border border-primary/20"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                          
                          <div className="flex gap-4">
                            <Button
                              onClick={() => window.open(project.github, '_blank')}
                              variant="outline"
                              className="flex-1"
                            >
                              <Github className="mr-2 h-4 w-4" />
                              Code
                            </Button>
                            <Button
                              onClick={() => window.open(project.live, '_blank')}
                              className="flex-1"
                            >
                              <ExternalLink className="mr-2 h-4 w-4" />
                              Live Demo
                            </Button>
                          </div>
                        </div>
                        
                        <div className="relative">
                          <div className="aspect-video rounded-xl overflow-hidden border border-border/20">
                            <img
                              src={project.image} // Use original image for carousel
                              alt={project.title}
                              className="w-full h-full object-cover"
                              loading="lazy"
                              decoding="async"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>
            
            {/* Carousel Indicators */}
            <div className="flex justify-center space-x-2 mt-6">
              {filteredProjects.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    currentIndex === index
                      ? 'bg-primary w-8'
                      : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleCloseModal}
          >
            <motion.div
              className="relative bg-card/95 backdrop-blur-sm rounded-2xl p-8 max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-border/20"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={handleCloseModal}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-muted/50 hover:bg-muted flex items-center justify-center transition-colors"
                aria-label="Close modal"
              >
                <X className="h-4 w-4" />
              </button>

              {/* Modal Content */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-3xl font-bold mb-4">{selectedProject.title}</h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {selectedProject.longDescription}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {selectedProject.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full border border-primary/20"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  <div className="grid grid-cols-3 gap-4 mb-6">
                    <div className="text-center p-3 bg-muted/30 rounded-lg">
                      <div className="font-bold text-lg">{selectedProject.stats.views}</div>
                      <div className="text-xs text-muted-foreground">Views</div>
                    </div>
                    <div className="text-center p-3 bg-muted/30 rounded-lg">
                      <div className="font-bold text-lg">{selectedProject.stats.stars}</div>
                      <div className="text-xs text-muted-foreground">Stars</div>
                    </div>
                    <div className="text-center p-3 bg-muted/30 rounded-lg">
                      <div className="font-bold text-lg">{selectedProject.stats.users}</div>
                      <div className="text-xs text-muted-foreground">Users</div>
                    </div>
                  </div>
                  
                  <div className="flex gap-4">
                    <Button
                      onClick={() => window.open(selectedProject.github, '_blank')}
                      variant="outline"
                      className="flex-1"
                    >
                      <Github className="mr-2 h-4 w-4" />
                      View Code
                    </Button>
                    <Button
                      onClick={() => window.open(selectedProject.live, '_blank')}
                      className="flex-1"
                    >
                      <ExternalLink className="mr-2 h-4 w-4" />
                      Live Demo
                    </Button>
                  </div>
                </div>
                
                <div className="relative">
                  <div className="aspect-video rounded-xl overflow-hidden border border-border/20">
                    <img
                      src={selectedProject.image} // Use original image for modal
                      alt={selectedProject.title}
                      className="w-full h-full object-cover"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
