import React, { useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Text, Float, OrbitControls, Environment, useGLTF, Stars } from '@react-three/drei';
import styled from 'styled-components';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useResponsive } from '../hooks/useResponsive';

gsap.registerPlugin(ScrollTrigger);

const HeroContainer = styled.section`
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
  
  @media (max-width: 768px) {
    padding: 20px;
  }
`;

const HeroContent = styled.div`
  text-align: center;
  z-index: 2;
  position: relative;
  max-width: 1200px;
  width: 100%;
  padding: 0 20px;
`;

const Hero3DContainer = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 1;
`;

const HeroTitle = styled.h1`
  font-family: 'Orbitron', monospace;
  font-size: clamp(3rem, 8vw, 6rem);
  font-weight: 900;
  margin-bottom: 1rem;
  background: linear-gradient(45deg, #00d4ff, #7c3aed, #00d4ff);
  background-size: 200% 200%;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  animation: gradientShift 3s ease-in-out infinite;
  
  @keyframes gradientShift {
    0%, 100% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
  }
`;

const HeroSubtitle = styled.h2`
  font-family: 'Poppins', sans-serif;
  font-size: clamp(1.2rem, 3vw, 2rem);
  font-weight: 300;
  color: #cccccc;
  margin-bottom: 2rem;
  opacity: 0;
`;

const HeroDescription = styled.p`
  font-family: 'Poppins', sans-serif;
  font-size: clamp(1rem, 2vw, 1.3rem);
  color: #888888;
  max-width: 600px;
  margin: 0 auto 3rem;
  opacity: 0;
`;

const ScrollIndicator = styled.div`
  position: absolute;
  bottom: 30px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  color: #00d4ff;
  font-size: 14px;
  opacity: 0;
`;

const ScrollArrow = styled.div`
  width: 2px;
  height: 30px;
  background: linear-gradient(to bottom, #00d4ff, transparent);
  margin-top: 10px;
  animation: scrollBounce 2s ease-in-out infinite;
  
  @keyframes scrollBounce {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(10px); }
  }
`;

// 3D Floating Car Component
const FloatingCar: React.FC = () => {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime) * 0.1;
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.2;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <mesh ref={meshRef} position={[0, 0, -2]}>
        <boxGeometry args={[2, 0.8, 4]} />
        <meshStandardMaterial 
          color="#00d4ff" 
          metalness={0.8} 
          roughness={0.2}
          emissive="#001122"
          emissiveIntensity={0.3}
        />
      </mesh>
    </Float>
  );
};

// 3D Text Component
const FloatingText: React.FC = () => {
  const textRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (textRef.current) {
      textRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.1;
    }
  });

  return (
    <group ref={textRef} position={[0, 1, 0]}>
      <Text
        fontSize={0.5}
        color="#7c3aed"
        anchorX="center"
        anchorY="middle"
        position={[0, 0, 0]}
        font="/fonts/orbitron.woff"
      >
        3D DEVELOPER
      </Text>
    </group>
  );
};

// Particle System
const Particles: React.FC = () => {
  const pointsRef = useRef<THREE.Points>(null);
  
  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.1;
    }
  });

  const particleCount = 1000;
  const positions = new Float32Array(particleCount * 3);
  
  for (let i = 0; i < particleCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 20;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 20;
  }

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particleCount}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial 
        size={0.02} 
        color="#00d4ff" 
        transparent 
        opacity={0.6}
      />
    </points>
  );
};

const HeroSection: React.FC = () => {
  const heroRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLHeadingElement>(null);
  const descriptionRef = useRef<HTMLParagraphElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const { isMobile } = useResponsive();

  useEffect(() => {
    const tl = gsap.timeline();
    
    tl.fromTo(titleRef.current, 
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1.5, ease: "power3.out" }
    )
    .fromTo(subtitleRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 1, ease: "power2.out" },
      "-=1"
    )
    .fromTo(descriptionRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 1, ease: "power2.out" },
      "-=0.5"
    )
    .fromTo(scrollRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" },
      "-=0.3"
    );
  }, []);

  return (
    <HeroContainer ref={heroRef}>
      <Hero3DContainer>
        <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
          <ambientLight intensity={0.3} />
          <pointLight position={[10, 10, 10]} intensity={1} color="#00d4ff" />
          <pointLight position={[-10, -10, -10]} intensity={0.5} color="#7c3aed" />
          <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
          <FloatingCar />
          <FloatingText />
          <Particles />
        </Canvas>
      </Hero3DContainer>
      
      <HeroContent>
        <HeroTitle ref={titleRef}>PORTFOLIO</HeroTitle>
        <HeroSubtitle ref={subtitleRef}>Interactive 3D Experience</HeroSubtitle>
        <HeroDescription ref={descriptionRef}>
          Welcome to my immersive 3D portfolio. Explore my work through an interactive journey 
          built with cutting-edge web technologies.
        </HeroDescription>
      </HeroContent>
      
      <ScrollIndicator ref={scrollRef}>
        <span>Scroll to explore</span>
        <ScrollArrow />
      </ScrollIndicator>
    </HeroContainer>
  );
};

export default HeroSection;
