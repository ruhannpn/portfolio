import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

const Hero = () => {
  const [text, setText] = useState('');
  const fullText = "Building the future with Data & Intelligence.";
  
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setText(fullText.slice(0, i));
      i++;
      if (i > fullText.length) clearInterval(interval);
    }, 500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="hero" className="min-h-screen flex flex-col justify-center items-center relative overflow-hidden px-6">
      {/* Background Particles (Subtle) */}
      <div className="absolute inset-0 z-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 blur-3xl rounded-full" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/20 blur-3xl rounded-full" />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="z-10 text-center"
      >
        <h2 className="text-primary font-mono text-xl mb-4 tracking-widest">HI, I'M</h2>
        <h1 className="text-6xl md:text-8xl font-bold mb-6 tracking-tight">
          <span className="text-white">Ruhann</span> <span className="text-primary">P.N</span>
        </h1>
        <h3 className="text-2xl md:text-3xl text-gray-400 font-mono mb-8 h-12">
          ML Engineer & Data Science Student
        </h3>
        <p className="text-lg md:text-xl text-gray-500 max-w-2xl mx-auto mb-12 font-sans italic">
          {text}<span className="animate-pulse">_</span>
        </p>
        
        <div className="flex flex-col md:flex-row gap-6 justify-center">
          <a 
            href="#projects" 
            className="px-8 py-4 bg-primary text-background font-bold rounded-sm hover:scale-105 transition-transform duration-300 shadow-[0_0_15px_rgba(0,245,255,0.4)]"
          >
            VIEW PROJECTS
          </a>
          <a 
            href="https://drive.google.com/drive/folders/1a7qoFpB5_YOxsykv5TvE8eK3hli01dgI?usp=sharing" 
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 border border-secondary text-secondary font-bold rounded-sm hover:bg-secondary/10 transition-all duration-300"
          >
            DOWNLOAD RESUME
          </a>
        </div>
      </motion.div>

      {/* Decorative Elements */}
      <div className="absolute bottom-10 left-10 text-xs font-mono text-gray-600 space-y-2 hidden md:block">
        <p>// LAT: 12.8344 N</p>
        <p>// LONG: 80.1533 E</p>
        <p>// VIT CHENNAI</p>
      </div>
      
      <div className="absolute bottom-10 right-10 flex flex-col items-center gap-4 hidden md:flex">
         <div className="w-px h-24 bg-gradient-to-t from-primary to-transparent" />
         <p className="rotate-90 text-xs font-mono text-primary tracking-widest translate-y-12 mb-12">SCROLL</p>
      </div>
    </section>
  );
};

export default Hero;
