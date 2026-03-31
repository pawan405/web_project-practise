import React, { useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Text, Box } from '@react-three/drei';
import styled from 'styled-components';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const AboutContainer = styled.section`
  min-height: 100vh;
  padding: 100px 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
`;

const AboutContent = styled.div`
  max-width: 1200px;
  width: 100%;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 60px;
  align-items: center;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 40px;
  }
`;

const AboutText = styled.div`
  z-index: 2;
`;

const AboutTitle = styled.h2`
  font-family: 'Orbitron', monospace;
  font-size: clamp(2rem, 4vw, 3rem);
  margin-bottom: 2rem;
  opacity: 0;
`;

const AboutDescription = styled.div`
  font-family: 'Poppins', sans-serif;
  font-size: clamp(1rem, 2vw, 1.2rem);
  line-height: 1.8;
  color: #cccccc;
  opacity: 0;
  
  p {
    margin-bottom: 1.5rem;
  }
`;

const AboutStats = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
  margin-top: 2rem;
  opacity: 0;
`;

const StatCard = styled.div`
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(0, 212, 255, 0.2);
  border-radius: 12px;
  padding: 20px;
  text-align: center;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
    border-color: rgba(0, 212, 255, 0.5);
    box-shadow: 0 10px 30px rgba(0, 212, 255, 0.2);
  }
`;

const StatNumber = styled.div`
  font-family: 'Orbitron', monospace;
  font-size: 2rem;
  font-weight: 700;
  color: #00d4ff;
  margin-bottom: 0.5rem;
`;

const StatLabel = styled.div`
  font-family: 'Poppins', sans-serif;
  font-size: 0.9rem;
  color: #888888;
`;

const About3D = styled.div`
  height: 500px;
  position: relative;
`;

// 3D Glass Card Component
const GlassCard: React.FC = () => {
  const cardRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (cardRef.current) {
      cardRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.2) * 0.1;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.2}>
      <group ref={cardRef}>
        <Box args={[3, 4, 0.2]} position={[0, 0, 0]}>
          <meshStandardMaterial 
            color="#ffffff"
            transparent
            opacity={0.1}
            metalness={0.8}
            roughness={0.1}
          />
        </Box>
        <Box args={[2.8, 3.8, 0.1]} position={[0, 0, 0.1]}>
          <meshStandardMaterial 
            color="#00d4ff"
            transparent
            opacity={0.2}
            metalness={0.9}
            roughness={0.05}
          />
        </Box>
      </group>
    </Float>
  );
};

// 3D Floating Elements
const FloatingElements: React.FC = () => {
  const elementsRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (elementsRef.current) {
      elementsRef.current.children.forEach((child, index) => {
        child.rotation.y = Math.sin(state.clock.elapsedTime + index) * 0.2;
        child.position.y = Math.sin(state.clock.elapsedTime * 0.5 + index) * 0.3;
      });
    }
  });

  return (
    <group ref={elementsRef}>
      {/* Floating geometric shapes */}
      <Box args={[0.3, 0.3, 0.3]} position={[-2, 1, 0]}>
        <meshStandardMaterial 
          color="#7c3aed" 
          metalness={0.8} 
          roughness={0.2}
          emissive="#2d1b69"
          emissiveIntensity={0.3}
        />
      </Box>
      <Box args={[0.2, 0.5, 0.2]} position={[2, -1, 0]}>
        <meshStandardMaterial 
          color="#00d4ff" 
          metalness={0.8} 
          roughness={0.2}
          emissive="#001122"
          emissiveIntensity={0.3}
        />
      </Box>
      <Box args={[0.4, 0.2, 0.4]} position={[0, 2, -1]}>
        <meshStandardMaterial 
          color="#ff6b6b" 
          metalness={0.8} 
          roughness={0.2}
          emissive="#4d1a1a"
          emissiveIntensity={0.3}
        />
      </Box>
    </group>
  );
};

const AboutSection: React.FC = () => {
  const aboutRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const descriptionRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: aboutRef.current,
        start: "top 80%",
        end: "bottom 20%",
        toggleActions: "play none none reverse"
      }
    });
    
    tl.fromTo(titleRef.current, 
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1, ease: "power3.out" }
    )
    .fromTo(descriptionRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 1, ease: "power2.out" },
      "-=0.5"
    )
    .fromTo(statsRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" },
      "-=0.3"
    );
  }, []);

  return (
    <AboutContainer ref={aboutRef}>
      <AboutContent>
        <AboutText>
          <AboutTitle ref={titleRef}>About Me</AboutTitle>
          <AboutDescription ref={descriptionRef}>
            <p>
              I'm a passionate 3D developer and creative technologist with over 5 years of experience 
              in building immersive web experiences. I specialize in Three.js, React Three Fiber, 
              and modern web technologies.
            </p>
            <p>
              My journey began with a fascination for bringing digital worlds to life through code. 
              I love creating interactive experiences that blur the line between reality and imagination, 
              pushing the boundaries of what's possible on the web.
            </p>
            <p>
              When I'm not coding, you'll find me exploring new technologies, contributing to open-source 
              projects, or experimenting with the latest 3D tools and techniques.
            </p>
          </AboutDescription>
          <AboutStats ref={statsRef}>
            <StatCard>
              <StatNumber>50+</StatNumber>
              <StatLabel>Projects Completed</StatLabel>
            </StatCard>
            <StatCard>
              <StatNumber>3+</StatNumber>
              <StatLabel>Years Experience</StatLabel>
            </StatCard>
            <StatCard>
              <StatNumber>15+</StatNumber>
              <StatLabel>Technologies</StatLabel>
            </StatCard>
            <StatCard>
              <StatNumber>100%</StatNumber>
              <StatLabel>Client Satisfaction</StatLabel>
            </StatCard>
          </AboutStats>
        </AboutText>
        
        <About3D>
          <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
            <ambientLight intensity={0.3} />
            <pointLight position={[10, 10, 10]} intensity={1} color="#00d4ff" />
            <pointLight position={[-10, -10, -10]} intensity={0.5} color="#7c3aed" />
            <GlassCard />
            <FloatingElements />
          </Canvas>
        </About3D>
      </AboutContent>
    </AboutContainer>
  );
};

export default AboutSection;

