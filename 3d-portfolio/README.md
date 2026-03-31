# 3D Portfolio - Interactive Experience

A stunning 3D portfolio website built with React, Three.js, and React Three Fiber, featuring immersive 3D environments, smooth animations, and a futuristic sci-fi design.

## 🚀 Features

- **Interactive 3D Environment**: Built with Three.js and React Three Fiber
- **Floating 3D Elements**: Animated car/avatar that responds to user interaction
- **Smooth GSAP Animations**: Professional transitions and scroll effects
- **Dark Sci-Fi Theme**: Neon blue and purple accents with glowing effects
- **Modern Typography**: Orbitron and Poppins fonts for futuristic feel
- **Fully Responsive**: Optimized for both desktop and mobile devices
- **Background Music**: Subtle ambient audio for enhanced immersion
- **Glass Morphism**: Futuristic glass card layouts throughout
- **Smooth Scrolling**: Enhanced scroll experience with Lenis

## 🛠️ Technologies Used

- **React 19** - Modern React with TypeScript
- **Three.js** - 3D graphics library
- **React Three Fiber** - React renderer for Three.js
- **React Three Drei** - Useful helpers for React Three Fiber
- **GSAP** - Professional animation library
- **Lenis** - Smooth scrolling library
- **Styled Components** - CSS-in-JS styling
- **React Helmet Async** - Document head management
- **Font Awesome** - Icon library

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── HeroSection.tsx     # Hero section with 3D intro
│   ├── AboutSection.tsx    # About section with glass cards
│   ├── SkillsSection.tsx   # Skills with 3D rotating icons
│   ├── ProjectsSection.tsx # Projects showcase
│   ├── ContactSection.tsx  # Contact form and social links
│   ├── LoadingScreen.tsx   # Loading animation
│   └── BackgroundMusic.tsx # Audio controls
├── hooks/               # Custom React hooks
│   ├── useScrollAnimations.ts # GSAP scroll animations
│   ├── useSmoothScroll.ts    # Lenis smooth scrolling
│   └── useResponsive.ts      # Responsive design utilities
├── styles/              # Global styles
│   └── GlobalStyle.ts       # Styled-components global styles
└── assets/              # Static assets
```

## 🎨 Design Features

### Color Scheme
- **Primary**: #00d4ff (Neon Blue)
- **Secondary**: #7c3aed (Purple)
- **Background**: #0a0a0a (Dark)
- **Text**: #ffffff (White)
- **Accent**: #cccccc (Light Gray)

### Typography
- **Headings**: Orbitron (Futuristic monospace)
- **Body**: Poppins (Modern sans-serif)

### 3D Elements
- Floating geometric shapes
- Interactive particle systems
- Rotating skill icons
- Glass morphism cards
- Neon glow effects

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd 3d-portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

### Build for Production

```bash
npm run build
```

## 📱 Responsive Design

The portfolio is fully responsive with breakpoints:
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px  
- **Desktop**: > 1024px
- **Large Screen**: > 1440px

## 🎵 Audio Features

- Background ambient music
- Toggle controls for audio
- Subtle audio effects for immersion
- Mobile-friendly audio controls

## 🔧 Customization

### Adding New Sections
1. Create a new component in `src/components/`
2. Import and add to `App.tsx`
3. Use the provided animation hooks for smooth transitions

### Modifying 3D Elements
- Edit components in `src/components/` to customize 3D scenes
- Use React Three Drei helpers for common 3D elements
- Adjust lighting and materials for different effects

### Styling Changes
- Modify `src/styles/GlobalStyle.ts` for global styles
- Update styled-components in individual components
- Adjust color scheme in the GlobalStyle file

## 🌟 Performance Optimizations

- Lazy loading of 3D components
- Optimized particle systems
- Efficient GSAP animations
- Responsive image loading
- Smooth scroll optimization

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the issues page.

## 📞 Contact

- **Email**: contact@example.com
- **LinkedIn**: [Your LinkedIn Profile]
- **GitHub**: [Your GitHub Profile]

---

Built with ❤️ using React, Three.js, and modern web technologies.