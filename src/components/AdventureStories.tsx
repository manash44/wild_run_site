"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

const stories = [
  {
    id: 1,
    title: "Surviving the Frozen Peaks of Antarctica",
    date: "Oct 12, 2024",
    image: "https://images.unsplash.com/photo-1517823382935-51bfcb0ec6bc?q=80&w=2070&auto=format&fit=crop",
    excerpt: "A thrilling tale of endurance and survival in one of the harshest environments on Earth.",
    isLarge: true,
  },
  {
    id: 2,
    title: "The Hidden Trails of the Amazon",
    date: "Sep 28, 2024",
    image: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?q=80&w=1972&auto=format&fit=crop",
    excerpt: "Discovering lost ecosystems and uncontacted beauty.",
    isLarge: false,
  },
  {
    id: 3,
    title: "Midnight Sun in Iceland",
    date: "Aug 15, 2024",
    image: "https://images.unsplash.com/photo-1504829857797-dd1c070ea83b?q=80&w=2070&auto=format&fit=crop",
    excerpt: "Photographing the endless days of summer.",
    isLarge: false,
  },
];

export default function AdventureStories() {
  return (
    <section className="py-24 bg-[#08111D] relative z-10">
      <div className="container mx-auto px-6">
        
        <div className="text-center mb-16">
          <span className="text-primary font-medium tracking-widest uppercase text-sm mb-3 block">
            Journal
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight">
            Adventure Stories
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Large Feature Article */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-8 group relative rounded-2xl overflow-hidden aspect-video lg:aspect-auto h-full min-h-[400px]"
          >
            <Image 
              src={stories[0].image}
              alt={stories[0].title}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#08111D] via-[#08111D]/50 to-transparent" />
            
            <div className="absolute inset-0 p-8 flex flex-col justify-end">
              <span className="text-white/70 text-sm mb-2 font-medium">{stories[0].date}</span>
              <h3 className="text-3xl lg:text-4xl font-bold text-white mb-4 line-clamp-2">
                {stories[0].title}
              </h3>
              <p className="text-white/80 text-lg mb-6 max-w-2xl line-clamp-2 hidden sm:block">
                {stories[0].excerpt}
              </p>
              <button className="flex items-center gap-2 text-primary font-medium hover:text-white transition-colors w-fit">
                Read Full Story <ArrowRight size={18} />
              </button>
            </div>
          </motion.div>

          {/* Smaller Articles */}
          <div className="lg:col-span-4 flex flex-col gap-8">
            {stories.slice(1).map((story, idx) => (
              <motion.div 
                key={story.id}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: idx * 0.2 }}
                className="group relative rounded-2xl overflow-hidden h-full min-h-[250px] flex-1"
              >
                <Image 
                  src={story.image}
                  alt={story.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#08111D] via-[#08111D]/60 to-transparent opacity-90" />
                
                <div className="absolute inset-0 p-6 flex flex-col justify-end">
                  <span className="text-white/70 text-xs mb-2 font-medium">{story.date}</span>
                  <h3 className="text-xl font-bold text-white mb-2 line-clamp-2">
                    {story.title}
                  </h3>
                  <button className="flex items-center gap-2 text-primary text-sm font-medium hover:text-white transition-colors mt-2">
                    Read More <ArrowRight size={16} />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
