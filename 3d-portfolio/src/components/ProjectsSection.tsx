import React, { useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Text, Box, Sphere, TorusKnot } from '@react-three/drei';
import styled from 'styled-components';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ProjectsContainer = styled.section`
  min-height: 100vh;
  padding: 100px 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  position: relative;
`;

const ProjectsContent = styled.div`
  max-width: 1400px;
  width: 100%;
  text-align: center;
`;

const ProjectsTitle = styled.h2`
  font-family: 'Orbitron', monospace;
  font-size: clamp(2rem, 4vw, 3rem);
  margin-bottom: 3rem;
  opacity: 0;
`;

const ProjectsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: 40px;
  margin-top: 4rem;
`;

const ProjectCard = styled.div`
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(0, 212, 255, 0.2);
  border-radius: 20px;
  padding: 30px;
  transition: all 0.3s ease;
  cursor: pointer;
  opacity: 0;
  position: relative;
  overflow: hidden;
  
  &:hover {
    transform: translateY(-10px);
    border-color: rgba(0, 212, 255, 0.5);
    box-shadow: 0 20px 40px rgba(0, 212, 255, 0.2);
  }
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(0, 212, 255, 0.1), transparent);
    transition: left 0.5s;
  }
  
  &:hover::before {
    left: 100%;
  }
`;

const Project3DContainer = styled.div`
  height: 250px;
  margin-bottom: 20px;
  position: relative;
`;

const ProjectName = styled.h3`
  font-family: 'Orbitron', monospace;
  font-size: 1.5rem;
  color: #00d4ff;
  margin-bottom: 1rem;
`;

const ProjectDescription = styled.p`
  font-family: 'Poppins', sans-serif;
  font-size: 1rem;
  color: #cccccc;
  line-height: 1.6;
  margin-bottom: 1.5rem;
`;

const ProjectTech = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 1.5rem;
`;

const TechTag = styled.span`
  background: rgba(124, 58, 237, 0.2);
  color: #7c3aed;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 0.8rem;
  font-family: 'Poppins', sans-serif;
  border: 1px solid rgba(124, 58, 237, 0.3);
`;

const ProjectLinks = styled.div`
  display: flex;
  gap: 15px;
  justify-content: center;
`;

const ProjectLink = styled.a`
  background: linear-gradient(45deg, #00d4ff, #7c3aed);
  color: white;
  padding: 10px 20px;
  border-radius: 8px;
  text-decoration: none;
  font-family: 'Poppins', sans-serif;
  font-weight: 600;
  font-size: 0.9rem;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(0, 212, 255, 0.3);
  }
`;

// 3D Project Scenes
const ECommerceScene: React.FC = () => {
  const groupRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.2;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.2}>
      <group ref={groupRef}>
        {/* Shopping cart */}
        <Box args={[0.8, 0.6, 1.2]} position={[0, 0, 0]}>
          <meshStandardMaterial 
            color="#00d4ff" 
            metalness={0.8} 
            roughness={0.2}
            emissive="#001122"
            emissiveIntensity={0.2}
          />
        </Box>
        {/* Products */}
        <Box args={[0.3, 0.3, 0.3]} position={[-0.4, 0.2, 0]}>
          <meshStandardMaterial 
            color="#7c3aed" 
            metalness={0.8} 
            roughness={0.2}
            emissive="#2d1b69"
            emissiveIntensity={0.3}
          />
        </Box>
        <Box args={[0.3, 0.3, 0.3]} position={[0.4, 0.2, 0]}>
          <meshStandardMaterial 
            color="#ff6b6b" 
            metalness={0.8} 
            roughness={0.2}
            emissive="#4d1a1a"
            emissiveIntensity={0.3}
          />
        </Box>
      </group>
    </Float>
  );
};

const DashboardScene: React.FC = () => {
  const groupRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.4) * 0.3;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.4} floatIntensity={0.3}>
      <group ref={groupRef}>
        {/* Dashboard panels */}
        <Box args={[1.5, 1, 0.1]} position={[0, 0, 0]}>
          <meshStandardMaterial 
            color="#ffffff" 
            metalness={0.9} 
            roughness={0.1}
            emissive="#ffffff"
            emissiveIntensity={0.1}
          />
        </Box>
        <Box args={[0.6, 0.3, 0.05]} position={[-0.3, 0.2, 0.06]}>
          <meshStandardMaterial 
            color="#00d4ff" 
            metalness={0.8} 
            roughness={0.2}
            emissive="#001122"
            emissiveIntensity={0.3}
          />
        </Box>
        <Box args={[0.6, 0.3, 0.05]} position={[0.3, 0.2, 0.06]}>
          <meshStandardMaterial 
            color="#7c3aed" 
            metalness={0.8} 
            roughness={0.2}
            emissive="#2d1b69"
            emissiveIntensity={0.3}
          />
        </Box>
        <Box args={[0.6, 0.3, 0.05]} position={[0, -0.2, 0.06]}>
          <meshStandardMaterial 
            color="#ff6b6b" 
            metalness={0.8} 
            roughness={0.2}
            emissive="#4d1a1a"
            emissiveIntensity={0.3}
          />
        </Box>
      </group>
    </Float>
  );
};

const GameScene: React.FC = () => {
  const groupRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.4;
      groupRef.current.children.forEach((child, index) => {
        child.position.y = Math.sin(state.clock.elapsedTime * 2 + index) * 0.2;
      });
    }
  });

  return (
    <Float speed={2.5} rotationIntensity={0.5} floatIntensity={0.4}>
      <group ref={groupRef}>
        {/* Game characters */}
        <Sphere args={[0.3, 32, 32]} position={[-0.5, 0, 0]}>
          <meshStandardMaterial 
            color="#00d4ff" 
            metalness={0.8} 
            roughness={0.2}
            emissive="#001122"
            emissiveIntensity={0.3}
          />
        </Sphere>
        <Sphere args={[0.3, 32, 32]} position={[0.5, 0, 0]}>
          <meshStandardMaterial 
            color="#7c3aed" 
            metalness={0.8} 
            roughness={0.2}
            emissive="#2d1b69"
            emissiveIntensity={0.3}
          />
        </Sphere>
        <TorusKnot args={[0.2, 0.05, 100, 16]} position={[0, 0, 0]}>
          <meshStandardMaterial 
            color="#ff6b6b" 
            metalness={0.8} 
            roughness={0.2}
            emissive="#4d1a1a"
            emissiveIntensity={0.3}
          />
        </TorusKnot>
      </group>
    </Float>
  );
};

const ProjectsSection: React.FC = () => {
  const projectsRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const projectCardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: projectsRef.current,
        start: "top 80%",
        end: "bottom 20%",
        toggleActions: "play none none reverse"
      }
    });
    
    tl.fromTo(titleRef.current, 
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1, ease: "power3.out" }
    );

    projectCardsRef.current.forEach((card, index) => {
      if (card) {
        tl.fromTo(card,
          { opacity: 0, y: 30, scale: 0.9 },
          { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: "power2.out" },
          `-=${0.7 - index * 0.1}`
        );
      }
    });
  }, []);

  const projects = [
    {
      name: "3D E-Commerce Platform",
      description: "An immersive shopping experience with 3D product visualization, virtual try-on features, and interactive product exploration.",
      tech: ["React", "Three.js", "WebGL", "GSAP"],
      scene: ECommerceScene,
      liveUrl: "#",
      githubUrl: "#"
    },
    {
      name: "Interactive Data Dashboard",
      description: "A real-time analytics dashboard with 3D data visualization, interactive charts, and immersive data exploration.",
      tech: ["React", "D3.js", "WebGL", "TypeScript"],
      scene: DashboardScene,
      liveUrl: "#",
      githubUrl: "#"
    },
    {
      name: "3D Web Game",
      description: "A browser-based 3D game with physics simulation, multiplayer support, and stunning visual effects.",
      tech: ["Three.js", "Cannon.js", "WebRTC", "GSAP"],
      scene: GameScene,
      liveUrl: "#",
      githubUrl: "#"
    }
  ];

  return (
    <ProjectsContainer ref={projectsRef}>
      <ProjectsContent>
        <ProjectsTitle ref={titleRef}>Featured Projects</ProjectsTitle>
        
        <ProjectsGrid>
          {projects.map((project, index) => {
            const SceneComponent = project.scene;
            return (
              <ProjectCard 
                key={project.name}
                ref={el => projectCardsRef.current[index] = el}
              >
                <Project3DContainer>
                  <Canvas camera={{ position: [0, 0, 3], fov: 75 }}>
                    <ambientLight intensity={0.4} />
                    <pointLight position={[5, 5, 5]} intensity={1} color="#00d4ff" />
                    <pointLight position={[-5, -5, -5]} intensity={0.5} color="#7c3aed" />
                    <SceneComponent />
                  </Canvas>
                </Project3DContainer>
                <ProjectName>{project.name}</ProjectName>
                <ProjectDescription>{project.description}</ProjectDescription>
                <ProjectTech>
                  {project.tech.map(tech => (
                    <TechTag key={tech}>{tech}</TechTag>
                  ))}
                </ProjectTech>
                <ProjectLinks>
                  <ProjectLink href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                    Live Demo
                  </ProjectLink>
                  <ProjectLink href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                    GitHub
                  </ProjectLink>
                </ProjectLinks>
              </ProjectCard>
            );
          })}
        </ProjectsGrid>
      </ProjectsContent>
    </ProjectsContainer>
  );
};

export default ProjectsSection;

