"use client";

import { motion } from "framer-motion";
import Image from "next/image";

interface PageHeaderProps {
  title: string;
  description: string;
  backgroundImage?: string;
}

export default function PageHeader({ 
  title, 
  description, 
  backgroundImage = "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=2070&auto=format&fit=crop" 
}: PageHeaderProps) {
  return (
    <section className="relative h-[60vh] min-h-[500px] w-full flex flex-col items-center justify-center overflow-hidden bg-[#08111D]">
      {/* Background Image */}
      <div className="absolute inset-0 w-full h-full">
        <Image 
          src={backgroundImage}
          alt={title}
          fill
          className="object-cover"
          priority
        />
        {/* Dark Fade Gradients */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#08111D]/80 via-[#08111D]/40 to-[#08111D] z-10" />
      </div>

      {/* Content */}
      <div className="relative z-20 text-center px-6 max-w-4xl mx-auto mt-20">
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-5xl md:text-7xl font-bold text-white tracking-tight mb-6"
        >
          {title}
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-white/80 text-lg md:text-xl font-light"
        >
          {description}
        </motion.p>
      </div>
    </section>
  );
}
