"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import { ChevronDown, Play } from "lucide-react";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const { scrollY } = useScroll();

  // Mouse Parallax Setup
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 150 };
  const smoothMouseX = useSpring(mouseX, springConfig);
  const smoothMouseY = useSpring(mouseY, springConfig);

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    const x = (clientX / innerWidth - 0.5) * 20; // 20px move range
    const y = (clientY / innerHeight - 0.5) * 20;
    mouseX.set(x);
    mouseY.set(y);
  };

  useEffect(() => {
    setMounted(true);
  }, []);

  // Scroll Parallax
  const yBg = useTransform(scrollY, [0, 1000], [0, 300]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);
  const scale = useTransform(scrollY, [0, 1000], [1, 1.1]);

  // Snow Particles
  const particles = Array.from({ length: 40 });

  return (
    <section 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-[#08111D]"
    >
      {/* Background Image with Parallax & Scaling */}
      <motion.div 
        style={{ y: yBg, scale }}
        className="absolute inset-0 w-full h-[120%] -top-[10%]"
      >
        <motion.div
          style={{ x: smoothMouseX, y: smoothMouseY }}
          className="w-full h-full"
        >
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{ 
              backgroundImage: 'url("https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=2070&auto=format&fit=crop")',
            }}
          />
        </motion.div>
        {/* Gradients for blending */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-[#08111D] z-10" />
      </motion.div>

      {/* Snow Particles Effect */}
      {mounted && (
        <div className="absolute inset-0 z-20 pointer-events-none overflow-hidden">
          {particles.map((_, i) => {
            const randomX = Math.random() * 100;
            const randomDelay = Math.random() * 5;
            const randomDuration = 5 + Math.random() * 10;
            const randomSize = Math.random() * 3 + 1;
            
            return (
              <motion.div
                key={i}
                initial={{ y: -10, x: `${randomX}vw`, opacity: Math.random() * 0.5 + 0.2 }}
                animate={{ 
                  y: "100vh", 
                  x: [`${randomX}vw`, `${randomX + (Math.random() * 10 - 5)}vw`] 
                }}
                transition={{ 
                  duration: randomDuration, 
                  repeat: Infinity, 
                  delay: randomDelay,
                  ease: "linear" 
                }}
                className="absolute top-0 bg-white rounded-full blur-[1px]"
                style={{ width: randomSize, height: randomSize }}
              />
            );
          })}
        </div>
      )}

      {/* Main Content */}
      <motion.div 
        style={{ opacity }}
        className="relative z-30 container mx-auto px-6 text-center flex flex-col items-center"
      >
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-primary font-semibold tracking-[0.2em] uppercase mb-4 text-sm md:text-base"
        >
          Into the Unknown
        </motion.span>
        
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="text-5xl md:text-7xl lg:text-8xl font-black text-white uppercase tracking-tight mb-6"
        >
          Discover The <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/50">Wild</span>
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="max-w-2xl text-white/80 text-lg md:text-xl font-light mb-10"
        >
          Explore breathtaking landscapes, hidden trails, and unforgettable adventures.
          Your ultimate journey begins where the road ends.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center gap-6"
        >
          <button className="bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-full font-semibold transition-all hover:scale-105 active:scale-95 w-full sm:w-auto">
            Start Exploring
          </button>
          
          <button className="group flex items-center gap-3 text-white px-8 py-4 rounded-full glass hover:bg-white/10 transition-all w-full sm:w-auto">
            <div className="bg-white/20 p-2 rounded-full group-hover:bg-primary transition-colors">
              <Play size={16} className="text-white fill-white ml-0.5" />
            </div>
            <span className="font-medium tracking-wide">Watch Journey</span>
          </button>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-2"
      >
        <span className="text-white/50 text-xs uppercase tracking-widest font-medium">Scroll to explore</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="text-white/50" size={20} />
        </motion.div>
      </motion.div>
    </section>
  );
}
