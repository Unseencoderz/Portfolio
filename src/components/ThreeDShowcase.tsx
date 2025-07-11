import React, { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Text, Sphere } from '@react-three/drei';
import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { shouldUse3D } from '@/lib/webgl-utils';
import { ProjectShowcaseFallback } from './ProjectShowcaseFallback';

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
  }
];

const ProjectCube: React.FC<{
  project: Project;
  position: [number, number, number];
  onClick: () => void;
}> = ({ project, position, onClick }) => {
  const meshRef = useRef<any>();
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime) * 0.1;
      meshRef.current.rotation.y += 0.01;
      meshRef.current.position.y =
        position[1] + Math.sin(state.clock.elapsedTime + position[0]) * 0.1;
    }
  });

  return (
    <group position={position}>
      <mesh
        ref={meshRef}
        onClick={onClick}
        onPointerOver={() => {
          setHovered(true);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          setHovered(false);
          document.body.style.cursor = 'default';
        }}
        scale={hovered ? 1.1 : 1}
      >
        <boxGeometry args={[1.5, 1.5, 1.5]} />
        <meshStandardMaterial color={project.color} wireframe={hovered} />
      </mesh>

      <Text
        position={[0, -1.2, 0]}
        fontSize={0.2}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
      >
        {project.title}
      </Text>

      {project.tech.slice(0, 3).map((tech, index) => {
        const angle = (index * Math.PI * 2) / 3;
        return (
          <group key={tech}>
            <Sphere
              args={[0.1]}
              position={[
                Math.cos(angle) * 2,
                Math.sin(angle) * 2 + 0.2 * Math.sin(performance.now() / 500),
                0,
              ]}
            >
              <meshStandardMaterial color="#ffffff" />
            </Sphere>
          </group>
        );
      })}
    </group>
  );
};

const Scene: React.FC<{ onProjectSelect: (project: Project) => void }> = ({
  onProjectSelect,
}) => {
  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} />
      <pointLight position={[-10, -10, -10]} color="#8B5CF6" intensity={0.3} />
      {projects.map((project, index) => (
        <ProjectCube
          key={project.id}
          project={project}
          position={[(index - 1) * 3, 0, 0]}
          onClick={() => onProjectSelect(project)}
        />
      ))}
      <OrbitControls makeDefault enableZoom={false} enablePan={false} />
    </>
  );
};

export const ThreeDShowcase: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [webGLSupported, setWebGLSupported] = useState<boolean | null>(null);

  useEffect(() => {
    // Check WebGL support on mount
    setWebGLSupported(shouldUse3D());
  }, []);

  // Show loading state while checking WebGL
  if (webGLSupported === null) {
    return (
      <section className="py-24 bg-gradient-to-b from-background to-muted/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-pulse">
            <div className="h-8 bg-muted/20 rounded w-64 mx-auto mb-4"></div>
            <div className="h-4 bg-muted/20 rounded w-96 mx-auto"></div>
          </div>
        </div>
      </section>
    );
  }

  // Use fallback if WebGL is not supported
  if (!webGLSupported) {
    return <ProjectShowcaseFallback />;
  }

  return (
    <section className="py-24 bg-gradient-to-b from-background to-muted/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-foreground via-primary to-foreground bg-clip-text text-transparent">
              3D Project Showcase
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Explore my projects in an interactive 3D environment. Click on any cube to learn more!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* 3D Canvas */}
          <motion.div
            className="h-96 bg-muted/20 rounded-2xl border border-border/20 overflow-hidden"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <Canvas 
              camera={{ position: [0, 0, 8] }}
              onCreated={({ gl }) => {
                gl.setPixelRatio(Math.min(window.devicePixelRatio, 2));
              }}
              fallback={
                <div className="flex items-center justify-center h-full">
                  <div className="text-center">
                    <div className="w-16 h-16 mx-auto mb-4 bg-muted/30 rounded-full flex items-center justify-center">
                      <span className="text-2xl">🎮</span>
                    </div>
                    <p className="text-muted-foreground">3D rendering unavailable</p>
                  </div>
                </div>
              }
            >
              <Scene onProjectSelect={setSelectedProject} />
            </Canvas>
          </motion.div>

          {/* Project Details */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            {selectedProject ? (
              <motion.div
                key={selectedProject.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="p-6 bg-muted/30 rounded-2xl border border-border/20 backdrop-blur-sm"
              >
                <h3 className="text-2xl font-bold mb-4" style={{ color: selectedProject.color }}>
                  {selectedProject.title}
                </h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {selectedProject.description}
                </p>

                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-muted-foreground mb-2">Technologies Used:</h4>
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

                <div className="flex gap-4">
                  <Button
                    asChild
                    className="flex-1"
                    style={{ backgroundColor: selectedProject.color }}
                  >
                    <a href={selectedProject.liveUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                      <ExternalLink className="w-4 h-4" />
                      Live Demo
                    </a>
                  </Button>
                  <Button variant="outline" asChild className="flex-1">
                    <a href={selectedProject.githubUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                      <Github className="w-4 h-4" />
                      Source Code
                    </a>
                  </Button>
                </div>
              </motion.div>
            ) : (
              <div className="p-6 bg-muted/20 rounded-2xl border border-border/20 text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
                  <ExternalLink className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Select a Project</h3>
                <p className="text-muted-foreground">
                  Click on any of the rotating cubes to explore the project details
                </p>
              </div>
            )}
          </motion.div>
        </div>

        {/* Instruction */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <p className="text-muted-foreground">
            💡 You can rotate the view by dragging your mouse over the 3D scene
          </p>
        </motion.div>
      </div>
    </section>
  );
};
