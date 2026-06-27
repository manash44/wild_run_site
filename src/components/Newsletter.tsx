"use client";

import { motion } from "framer-motion";
import { Send } from "lucide-react";
import Image from "next/image";

export default function Newsletter() {
  return (
    <section className="py-24 bg-[#08111D] relative">
      <div className="container mx-auto px-6">
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="relative rounded-3xl overflow-hidden py-24 px-6 text-center"
        >
          {/* Background Image */}
          <div className="absolute inset-0 z-0">
            <Image 
              src="https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=2074&auto=format&fit=crop"
              alt="Newsletter Background"
              fill
              className="object-cover"
              sizes="100vw"
            />
            {/* Dark Overlay with Glow */}
            <div className="absolute inset-0 bg-[#08111D]/80 backdrop-blur-sm z-10" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-primary/20 rounded-full blur-[100px] z-10" />
          </div>

          <div className="relative z-20 max-w-2xl mx-auto flex flex-col items-center">
            <motion.span 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-primary font-medium tracking-widest uppercase text-sm mb-4"
            >
              Stay Updated
            </motion.span>
            
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-6"
            >
              Join The Adventure Community
            </motion.h2>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-white/80 text-lg mb-10"
            >
              Subscribe to our newsletter for exclusive expedition offers, hidden trail guides, and inspiring stories delivered straight to your inbox.
            </motion.p>
            
            <motion.form 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
              onSubmit={(e) => e.preventDefault()}
              className="w-full max-w-md flex flex-col sm:flex-row gap-3 glass p-2 rounded-2xl relative"
            >
              <input 
                type="email" 
                placeholder="Enter your email address" 
                required
                suppressHydrationWarning
                className="w-full bg-transparent text-white px-4 py-3 outline-none placeholder:text-white/50"
              />
              <button 
                type="submit"
                className="bg-primary hover:bg-primary/90 text-white px-6 py-3 rounded-xl font-medium transition-all flex items-center justify-center gap-2 group whitespace-nowrap"
              >
                <span>Subscribe</span>
                <Send size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </motion.form>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
