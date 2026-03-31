import React from 'react';
import styled, { keyframes } from 'styled-components';

const pulse = keyframes`
  0% {
    transform: scale(1);
    opacity: 1;
  }
  50% {
    transform: scale(1.1);
    opacity: 0.7;
  }
  100% {
    transform: scale(1);
    opacity: 1;
  }
`;

const rotate = keyframes`
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
`;

const LoadingContainer = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 100%);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  z-index: 9999;
`;

const LoadingSpinner = styled.div`
  width: 80px;
  height: 80px;
  border: 3px solid rgba(0, 212, 255, 0.3);
  border-top: 3px solid #00d4ff;
  border-radius: 50%;
  animation: ${rotate} 1s linear infinite;
  margin-bottom: 2rem;
`;

const LoadingText = styled.h2`
  font-family: 'Orbitron', monospace;
  font-size: 1.5rem;
  color: #00d4ff;
  animation: ${pulse} 2s ease-in-out infinite;
  text-align: center;
`;

const LoadingSubtext = styled.p`
  font-family: 'Poppins', sans-serif;
  font-size: 1rem;
  color: #7c3aed;
  margin-top: 1rem;
  text-align: center;
`;

const LoadingScreen: React.FC = () => {
  return (
    <LoadingContainer>
      <LoadingSpinner />
      <LoadingText>Loading 3D Experience</LoadingText>
      <LoadingSubtext>Preparing your journey...</LoadingSubtext>
    </LoadingContainer>
  );
};

export default LoadingScreen;

