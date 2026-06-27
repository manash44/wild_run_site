"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

const destinations = [
  {
    id: 1,
    title: "The Dolomites",
    location: "Italy",
    image: "https://images.unsplash.com/photo-1518457607834-6e8d80c183c5?q=80&w=1974&auto=format&fit=crop",
    category: "Mountain",
    description: "Experience the jagged peaks and stunning alpine valleys."
  },
  {
    id: 2,
    title: "Patagonia",
    location: "Argentina",
    image: "https://images.unsplash.com/photo-1472396961693-142e6e269027?q=80&w=2070&auto=format&fit=crop",
    category: "Wilderness",
    description: "Trek through glaciers, turquoise lakes, and dramatic spires."
  },
  {
    id: 3,
    title: "Banff National Park",
    location: "Canada",
    image: "https://images.unsplash.com/photo-1503614472-8c93d56e92ce?q=80&w=2011&auto=format&fit=crop",
    category: "Forest",
    description: "Crystal clear lakes surrounded by towering pine forests."
  },
  {
    id: 4,
    title: "Swiss Alps",
    location: "Switzerland",
    image: "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?q=80&w=2070&auto=format&fit=crop",
    category: "Snow",
    description: "World-class skiing and breathtaking snow-capped vistas."
  }
];

function MagneticButton({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouse = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current!.getBoundingClientRect();
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);
    setPosition({ x: middleX * 0.2, y: middleY * 0.2 });
  };

  const reset = () => {
    setPosition({ x: 0, y: 0 });
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
      className="relative z-20 cursor-pointer"
    >
      {children}
    </motion.div>
  );
}

export default function PopularDestinations() {
  return (
    <section className="py-24 bg-[#08111D] relative">
      <div className="container mx-auto px-6">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="text-primary font-medium tracking-widest uppercase text-sm mb-3 block">
              Trending Now
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight">
              Popular Destinations
            </h2>
          </div>
          
          <button className="text-white hover:text-primary transition-colors flex items-center gap-2 font-medium">
            View All Destinations
            <ArrowUpRight size={20} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {destinations.map((dest, idx) => (
            <motion.div
              key={dest.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group relative rounded-2xl overflow-hidden aspect-[3/4]"
            >
              <Image 
                src={dest.image}
                alt={dest.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
              />
              
              <div className="absolute inset-0 bg-gradient-to-t from-[#08111D] via-[#08111D]/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />
              
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <div className="mb-auto flex justify-between items-start">
                  <span className="bg-primary/90 text-white text-xs font-bold uppercase tracking-wider py-1.5 px-3 rounded-full backdrop-blur-md">
                    {dest.category}
                  </span>
                  
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-4 group-hover:translate-y-0">
                    <MagneticButton>
                      <div className="bg-white text-primary w-10 h-10 rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                        <ArrowUpRight size={20} />
                      </div>
                    </MagneticButton>
                  </div>
                </div>
                
                <div className="transform translate-y-8 group-hover:translate-y-0 transition-transform duration-500">
                  <p className="text-primary font-medium text-sm mb-1">{dest.location}</p>
                  <h3 className="text-2xl font-bold text-white mb-2">{dest.title}</h3>
                  <p className="text-white/70 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 line-clamp-2">
                    {dest.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
