import React, { useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Text, Box, Sphere, Torus } from '@react-three/drei';
import styled from 'styled-components';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const SkillsContainer = styled.section`
  min-height: 100vh;
  padding: 100px 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  position: relative;
`;

const SkillsContent = styled.div`
  max-width: 1400px;
  width: 100%;
  text-align: center;
`;

const SkillsTitle = styled.h2`
  font-family: 'Orbitron', monospace;
  font-size: clamp(2rem, 4vw, 3rem);
  margin-bottom: 3rem;
  opacity: 0;
`;

const SkillsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 40px;
  margin-top: 4rem;
`;

const SkillCard = styled.div`
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(0, 212, 255, 0.2);
  border-radius: 16px;
  padding: 30px;
  transition: all 0.3s ease;
  cursor: pointer;
  opacity: 0;
  
  &:hover {
    transform: translateY(-10px);
    border-color: rgba(0, 212, 255, 0.5);
    box-shadow: 0 20px 40px rgba(0, 212, 255, 0.2);
  }
`;

const Skill3DContainer = styled.div`
  height: 200px;
  margin-bottom: 20px;
`;

const SkillName = styled.h3`
  font-family: 'Orbitron', monospace;
  font-size: 1.5rem;
  color: #00d4ff;
  margin-bottom: 1rem;
`;

const SkillDescription = styled.p`
  font-family: 'Poppins', sans-serif;
  font-size: 1rem;
  color: #cccccc;
  line-height: 1.6;
`;

const SkillLevel = styled.div`
  margin-top: 15px;
  font-family: 'Poppins', sans-serif;
  font-size: 0.9rem;
  color: #7c3aed;
`;

// 3D Skill Icons
const ReactIcon: React.FC = () => {
  const meshRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime) * 0.3;
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.5) * 0.2;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.3}>
      <group ref={meshRef}>
        <Sphere args={[1, 32, 32]}>
          <meshStandardMaterial 
            color="#61dafb" 
            metalness={0.8} 
            roughness={0.2}
            emissive="#1a4d5c"
            emissiveIntensity={0.3}
          />
        </Sphere>
        <Torus args={[1.2, 0.1, 16, 100]} rotation={[Math.PI / 2, 0, 0]}>
          <meshStandardMaterial 
            color="#61dafb" 
            metalness={0.8} 
            roughness={0.2}
            emissive="#1a4d5c"
            emissiveIntensity={0.2}
          />
        </Torus>
        <Torus args={[1.2, 0.1, 16, 100]} rotation={[Math.PI / 2, Math.PI / 3, 0]}>
          <meshStandardMaterial 
            color="#61dafb" 
            metalness={0.8} 
            roughness={0.2}
            emissive="#1a4d5c"
            emissiveIntensity={0.2}
          />
        </Torus>
        <Torus args={[1.2, 0.1, 16, 100]} rotation={[Math.PI / 2, -Math.PI / 3, 0]}>
          <meshStandardMaterial 
            color="#61dafb" 
            metalness={0.8} 
            roughness={0.2}
            emissive="#1a4d5c"
            emissiveIntensity={0.2}
          />
        </Torus>
      </group>
    </Float>
  );
};

const ThreeJSIcon: React.FC = () => {
  const meshRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime) * 0.4;
      meshRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.3) * 0.2;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.6} floatIntensity={0.4}>
      <group ref={meshRef}>
        <Box args={[1, 1, 1]}>
          <meshStandardMaterial 
            color="#000000" 
            metalness={0.9} 
            roughness={0.1}
            emissive="#000000"
            emissiveIntensity={0.1}
          />
        </Box>
        <Box args={[0.3, 0.3, 0.3]} position={[0, 0, 0.7]}>
          <meshStandardMaterial 
            color="#00ff00" 
            metalness={0.8} 
            roughness={0.2}
            emissive="#003300"
            emissiveIntensity={0.4}
          />
        </Box>
        <Box args={[0.3, 0.3, 0.3]} position={[0, 0, -0.7]}>
          <meshStandardMaterial 
            color="#ff0000" 
            metalness={0.8} 
            roughness={0.2}
            emissive="#330000"
            emissiveIntensity={0.4}
          />
        </Box>
      </group>
    </Float>
  );
};

const TypeScriptIcon: React.FC = () => {
  const meshRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime) * 0.2;
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.7) * 0.3;
    }
  });

  return (
    <Float speed={2.5} rotationIntensity={0.4} floatIntensity={0.2}>
      <group ref={meshRef}>
        <Box args={[1.5, 1, 0.2]}>
          <meshStandardMaterial 
            color="#3178c6" 
            metalness={0.8} 
            roughness={0.2}
            emissive="#0d2a4a"
            emissiveIntensity={0.3}
          />
        </Box>
        <Box args={[0.3, 0.3, 0.1]} position={[0.4, 0.2, 0.15]}>
          <meshStandardMaterial 
            color="#ffffff" 
            metalness={0.9} 
            roughness={0.1}
            emissive="#ffffff"
            emissiveIntensity={0.1}
          />
        </Box>
      </group>
    </Float>
  );
};

const GSAPIcon: React.FC = () => {
  const meshRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime) * 0.5;
      meshRef.current.children.forEach((child, index) => {
        child.scale.setScalar(1 + Math.sin(state.clock.elapsedTime * 2 + index) * 0.2);
      });
    }
  });

  return (
    <Float speed={1.8} rotationIntensity={0.7} floatIntensity={0.5}>
      <group ref={meshRef}>
        <Box args={[0.4, 0.4, 0.4]} position={[-0.3, 0, 0]}>
          <meshStandardMaterial 
            color="#88ce02" 
            metalness={0.8} 
            roughness={0.2}
            emissive="#2d4a00"
            emissiveIntensity={0.3}
          />
        </Box>
        <Box args={[0.4, 0.4, 0.4]} position={[0, 0, 0]}>
          <meshStandardMaterial 
            color="#88ce02" 
            metalness={0.8} 
            roughness={0.2}
            emissive="#2d4a00"
            emissiveIntensity={0.3}
          />
        </Box>
        <Box args={[0.4, 0.4, 0.4]} position={[0.3, 0, 0]}>
          <meshStandardMaterial 
            color="#88ce02" 
            metalness={0.8} 
            roughness={0.2}
            emissive="#2d4a00"
            emissiveIntensity={0.3}
          />
        </Box>
      </group>
    </Float>
  );
};

const SkillsSection: React.FC = () => {
  const skillsRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const skillCardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: skillsRef.current,
        start: "top 80%",
        end: "bottom 20%",
        toggleActions: "play none none reverse"
      }
    });
    
    tl.fromTo(titleRef.current, 
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1, ease: "power3.out" }
    );

    skillCardsRef.current.forEach((card, index) => {
      if (card) {
        tl.fromTo(card,
          { opacity: 0, y: 30, scale: 0.9 },
          { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: "power2.out" },
          `-=${0.7 - index * 0.1}`
        );
      }
    });
  }, []);

  const skills = [
    {
      name: "React & React Three Fiber",
      description: "Building interactive 3D web experiences with React and Three.js integration.",
      level: "Expert",
      icon: ReactIcon
    },
    {
      name: "Three.js",
      description: "Creating stunning 3D graphics, animations, and interactive scenes for the web.",
      level: "Advanced",
      icon: ThreeJSIcon
    },
    {
      name: "TypeScript",
      description: "Writing type-safe, maintainable code with modern JavaScript features.",
      level: "Expert",
      icon: TypeScriptIcon
    },
    {
      name: "GSAP Animations",
      description: "Crafting smooth, performant animations and transitions for enhanced user experience.",
      level: "Advanced",
      icon: GSAPIcon
    }
  ];

  return (
    <SkillsContainer ref={skillsRef}>
      <SkillsContent>
        <SkillsTitle ref={titleRef}>Skills & Technologies</SkillsTitle>
        
        <SkillsGrid>
          {skills.map((skill, index) => {
            const IconComponent = skill.icon;
            return (
              <SkillCard 
                key={skill.name}
                ref={el => skillCardsRef.current[index] = el}
              >
                <Skill3DContainer>
                  <Canvas camera={{ position: [0, 0, 3], fov: 75 }}>
                    <ambientLight intensity={0.4} />
                    <pointLight position={[5, 5, 5]} intensity={1} color="#00d4ff" />
                    <pointLight position={[-5, -5, -5]} intensity={0.5} color="#7c3aed" />
                    <IconComponent />
                  </Canvas>
                </Skill3DContainer>
                <SkillName>{skill.name}</SkillName>
                <SkillDescription>{skill.description}</SkillDescription>
                <SkillLevel>Level: {skill.level}</SkillLevel>
              </SkillCard>
            );
          })}
        </SkillsGrid>
      </SkillsContent>
    </SkillsContainer>
  );
};

export default SkillsSection;

