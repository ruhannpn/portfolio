import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';

function App() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="relative bg-background text-white selection:bg-primary/30 selection:text-primary">
      {/* Visual Effects */}
      <div className="noise-overlay" />
      <div 
        className="custom-cursor hidden lg:block"
        style={{ 
          transform: `translate(${mousePos.x - 10}px, ${mousePos.y - 10}px)`,
        }}
      />
      
      <Navbar />
      
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>

      <footer className="py-10 text-center border-t border-gray-900 bg-background">
        <p className="text-gray-600 font-mono text-[10px] tracking-widest uppercase">
          Synthesized with care // Ruhann P.N // 2026
        </p>
      </footer>
    </div>
  );
}

export default App;
