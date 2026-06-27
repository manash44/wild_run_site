"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Maximize2 } from "lucide-react";

const galleryImages = [
  { id: 1, title: "Mountain Peak", image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=2070&auto=format&fit=crop", height: "h-[400px]" },
  { id: 2, title: "Forest Trail", image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=2071&auto=format&fit=crop", height: "h-[300px]" },
  { id: 3, title: "Camping under Stars", image: "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?q=80&w=2070&auto=format&fit=crop", height: "h-[500px]" },
  { id: 4, title: "Wild River", image: "https://images.unsplash.com/photo-1444858291040-58f756a3bdd6?q=80&w=2070&auto=format&fit=crop", height: "h-[350px]" },
  { id: 5, title: "Alpine Lake", image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=2070&auto=format&fit=crop", height: "h-[450px]" },
  { id: 6, title: "Winter Expedition", image: "https://images.unsplash.com/photo-1517824806704-9040b037703b?q=80&w=2070&auto=format&fit=crop", height: "h-[300px]" },
];

export default function Gallery() {
  return (
    <section className="py-24 bg-[#08111D] relative z-10">
      <div className="container mx-auto px-6">
        
        <div className="text-center mb-16">
          <span className="text-primary font-medium tracking-widest uppercase text-sm mb-3 block">
            Through the Lens
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight">
            Gallery Showcase
          </h2>
        </div>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {galleryImages.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`relative rounded-2xl overflow-hidden group break-inside-avoid w-full ${item.height}`}
            >
              <Image 
                src={item.image}
                alt={item.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
              
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center pointer-events-none">
                <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white mb-3 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <Maximize2 size={20} />
                </div>
                <h3 className="text-white font-semibold text-lg tracking-wide transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75">
                  {item.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
