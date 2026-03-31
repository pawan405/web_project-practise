import React from 'react';
import { Canvas } from '@react-three/fiber';
import { Suspense } from 'react';
import { Helmet } from 'react-helmet-async';
import styled from 'styled-components';
import { GlobalStyle } from './styles/GlobalStyle';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import ProjectsSection from './components/ProjectsSection';
import ContactSection from './components/ContactSection';
import LoadingScreen from './components/LoadingScreen';
import BackgroundMusic from './components/BackgroundMusic';
import { useSmoothScroll } from './hooks/useSmoothScroll';

const AppContainer = styled.div`
  position: relative;
  width: 100%;
  min-height: 100vh;
  overflow-x: hidden;
`;

const CanvasContainer = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: -1;
`;

const ContentContainer = styled.div`
  position: relative;
  z-index: 1;
`;

function App() {
  useSmoothScroll();

  return (
    <>
      <Helmet>
        <title>3D Portfolio - Interactive Experience</title>
        <meta name="description" content="An interactive 3D portfolio built with Three.js and React Three Fiber" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </Helmet>
      
      <GlobalStyle />
      
      <AppContainer>
        <CanvasContainer>
          <Canvas
            camera={{ position: [0, 0, 5], fov: 75 }}
            gl={{ antialias: true, alpha: true }}
            dpr={[1, 2]}
          >
            <Suspense fallback={null}>
              {/* 3D Scene components will be added here */}
            </Suspense>
          </Canvas>
        </CanvasContainer>

        <ContentContainer>
          <Suspense fallback={<LoadingScreen />}>
            <HeroSection />
            <AboutSection />
            <SkillsSection />
            <ProjectsSection />
            <ContactSection />
          </Suspense>
        </ContentContainer>

        <BackgroundMusic />
      </AppContainer>
    </>
  );
}

export default App;