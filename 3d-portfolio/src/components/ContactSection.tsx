import React, { useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Text, Sphere, Box } from '@react-three/drei';
import styled from 'styled-components';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ContactContainer = styled.section`
  min-height: 100vh;
  padding: 100px 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  position: relative;
`;

const ContactContent = styled.div`
  max-width: 1000px;
  width: 100%;
  text-align: center;
`;

const ContactTitle = styled.h2`
  font-family: 'Orbitron', monospace;
  font-size: clamp(2rem, 4vw, 3rem);
  margin-bottom: 3rem;
  opacity: 0;
`;

const ContactDescription = styled.p`
  font-family: 'Poppins', sans-serif;
  font-size: clamp(1rem, 2vw, 1.3rem);
  color: #cccccc;
  margin-bottom: 4rem;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
  opacity: 0;
`;

const ContactForm = styled.form`
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(0, 212, 255, 0.2);
  border-radius: 20px;
  padding: 40px;
  max-width: 600px;
  margin: 0 auto 4rem;
  opacity: 0;
`;

const FormGroup = styled.div`
  margin-bottom: 25px;
  text-align: left;
`;

const Label = styled.label`
  display: block;
  font-family: 'Poppins', sans-serif;
  font-size: 1rem;
  color: #00d4ff;
  margin-bottom: 8px;
  font-weight: 500;
`;

const Input = styled.input`
  width: 100%;
  padding: 15px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(0, 212, 255, 0.3);
  border-radius: 8px;
  color: #ffffff;
  font-family: 'Poppins', sans-serif;
  font-size: 1rem;
  transition: all 0.3s ease;
  
  &:focus {
    outline: none;
    border-color: #00d4ff;
    box-shadow: 0 0 10px rgba(0, 212, 255, 0.3);
  }
  
  &::placeholder {
    color: #888888;
  }
`;

const TextArea = styled.textarea`
  width: 100%;
  padding: 15px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(0, 212, 255, 0.3);
  border-radius: 8px;
  color: #ffffff;
  font-family: 'Poppins', sans-serif;
  font-size: 1rem;
  min-height: 120px;
  resize: vertical;
  transition: all 0.3s ease;
  
  &:focus {
    outline: none;
    border-color: #00d4ff;
    box-shadow: 0 0 10px rgba(0, 212, 255, 0.3);
  }
  
  &::placeholder {
    color: #888888;
  }
`;

const SubmitButton = styled.button`
  background: linear-gradient(45deg, #00d4ff, #7c3aed);
  border: none;
  padding: 15px 40px;
  border-radius: 8px;
  color: white;
  font-family: 'Poppins', sans-serif;
  font-weight: 600;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 20px rgba(0, 212, 255, 0.3);
  }
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
    transition: left 0.5s;
  }
  
  &:hover::before {
    left: 100%;
  }
`;

const SocialLinks = styled.div`
  display: flex;
  justify-content: center;
  gap: 30px;
  margin-top: 3rem;
  opacity: 0;
`;

const SocialLink = styled.a`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 60px;
  height: 60px;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(0, 212, 255, 0.3);
  border-radius: 50%;
  color: #00d4ff;
  font-size: 24px;
  text-decoration: none;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
    border-color: #00d4ff;
    box-shadow: 0 10px 20px rgba(0, 212, 255, 0.3);
    color: #ffffff;
  }
`;

const Contact3DContainer = styled.div`
  height: 300px;
  margin-bottom: 2rem;
`;

// 3D Contact Scene
const ContactScene: React.FC = () => {
  const groupRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.2) * 0.3;
      groupRef.current.children.forEach((child, index) => {
        child.position.y = Math.sin(state.clock.elapsedTime * 0.5 + index) * 0.2;
      });
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.2}>
      <group ref={groupRef}>
        {/* Central communication hub */}
        <Sphere args={[0.8, 32, 32]} position={[0, 0, 0]}>
          <meshStandardMaterial 
            color="#00d4ff" 
            metalness={0.8} 
            roughness={0.2}
            emissive="#001122"
            emissiveIntensity={0.3}
          />
        </Sphere>
        
        {/* Orbiting connection nodes */}
        <Sphere args={[0.2, 16, 16]} position={[1.5, 0, 0]}>
          <meshStandardMaterial 
            color="#7c3aed" 
            metalness={0.8} 
            roughness={0.2}
            emissive="#2d1b69"
            emissiveIntensity={0.4}
          />
        </Sphere>
        <Sphere args={[0.2, 16, 16]} position={[-1.5, 0, 0]}>
          <meshStandardMaterial 
            color="#ff6b6b" 
            metalness={0.8} 
            roughness={0.2}
            emissive="#4d1a1a"
            emissiveIntensity={0.4}
          />
        </Sphere>
        <Sphere args={[0.2, 16, 16]} position={[0, 1.5, 0]}>
          <meshStandardMaterial 
            color="#00ff88" 
            metalness={0.8} 
            roughness={0.2}
            emissive="#003322"
            emissiveIntensity={0.4}
          />
        </Sphere>
        <Sphere args={[0.2, 16, 16]} position={[0, -1.5, 0]}>
          <meshStandardMaterial 
            color="#ffaa00" 
            metalness={0.8} 
            roughness={0.2}
            emissive="#4d3300"
            emissiveIntensity={0.4}
          />
        </Sphere>
        
        {/* Connection lines */}
        <Box args={[3, 0.02, 0.02]} position={[0, 0, 0]}>
          <meshStandardMaterial 
            color="#00d4ff" 
            emissive="#00d4ff"
            emissiveIntensity={0.2}
          />
        </Box>
        <Box args={[0.02, 3, 0.02]} position={[0, 0, 0]}>
          <meshStandardMaterial 
            color="#7c3aed" 
            emissive="#7c3aed"
            emissiveIntensity={0.2}
          />
        </Box>
      </group>
    </Float>
  );
};

const ContactSection: React.FC = () => {
  const contactRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const descriptionRef = useRef<HTMLParagraphElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const socialRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: contactRef.current,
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
    .fromTo(formRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 1, ease: "power2.out" },
      "-=0.3"
    )
    .fromTo(socialRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" },
      "-=0.2"
    );
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted');
  };

  return (
    <ContactContainer ref={contactRef}>
      <ContactContent>
        <ContactTitle ref={titleRef}>Get In Touch</ContactTitle>
        <ContactDescription ref={descriptionRef}>
          Ready to bring your ideas to life? Let's create something amazing together. 
          I'm always excited to work on new projects and collaborate with fellow creators.
        </ContactDescription>
        
        <Contact3DContainer>
          <Canvas camera={{ position: [0, 0, 4], fov: 75 }}>
            <ambientLight intensity={0.4} />
            <pointLight position={[5, 5, 5]} intensity={1} color="#00d4ff" />
            <pointLight position={[-5, -5, -5]} intensity={0.5} color="#7c3aed" />
            <ContactScene />
          </Canvas>
        </Contact3DContainer>
        
        <ContactForm ref={formRef} onSubmit={handleSubmit}>
          <FormGroup>
            <Label htmlFor="name">Name</Label>
            <Input 
              type="text" 
              id="name" 
              name="name" 
              placeholder="Your name" 
              required 
            />
          </FormGroup>
          
          <FormGroup>
            <Label htmlFor="email">Email</Label>
            <Input 
              type="email" 
              id="email" 
              name="email" 
              placeholder="your.email@example.com" 
              required 
            />
          </FormGroup>
          
          <FormGroup>
            <Label htmlFor="subject">Subject</Label>
            <Input 
              type="text" 
              id="subject" 
              name="subject" 
              placeholder="Project inquiry" 
              required 
            />
          </FormGroup>
          
          <FormGroup>
            <Label htmlFor="message">Message</Label>
            <TextArea 
              id="message" 
              name="message" 
              placeholder="Tell me about your project..." 
              required 
            />
          </FormGroup>
          
          <SubmitButton type="submit">
            Send Message
          </SubmitButton>
        </ContactForm>
        
        <SocialLinks ref={socialRef}>
          <SocialLink href="https://github.com" target="_blank" rel="noopener noreferrer" title="GitHub">
            <i className="fab fa-github"></i>
          </SocialLink>
          <SocialLink href="https://linkedin.com" target="_blank" rel="noopener noreferrer" title="LinkedIn">
            <i className="fab fa-linkedin"></i>
          </SocialLink>
          <SocialLink href="https://twitter.com" target="_blank" rel="noopener noreferrer" title="Twitter">
            <i className="fab fa-twitter"></i>
          </SocialLink>
          <SocialLink href="mailto:contact@example.com" title="Email">
            <i className="fas fa-envelope"></i>
          </SocialLink>
        </SocialLinks>
      </ContactContent>
    </ContactContainer>
  );
};

export default ContactSection;

