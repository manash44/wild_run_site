"use client";

import { motion } from "framer-motion";
import { Compass, ShieldCheck, Globe2, Users } from "lucide-react";

const features = [
  {
    icon: Compass,
    title: "Expert Guides",
    description: "Our certified guides have decades of combined wilderness experience to lead you safely.",
  },
  {
    icon: ShieldCheck,
    title: "Safety First",
    description: "Industry-leading safety protocols and emergency response planning for every expedition.",
  },
  {
    icon: Globe2,
    title: "Global Destinations",
    description: "From the Himalayas to the Andes, explore the most breathtaking landscapes on Earth.",
  },
  {
    icon: Users,
    title: "Community Support",
    description: "Join a passionate network of like-minded adventurers and share your stories.",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const }
  },
};

export default function WhyChooseUs() {
  return (
    <section className="py-24 bg-[#08111D] relative z-10">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-primary font-medium tracking-widest uppercase text-sm mb-3 block"
          >
            The Wilderness Awaits
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold text-white tracking-tight"
          >
            Why Travel With Us
          </motion.h2>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              className="group glass p-8 rounded-2xl relative overflow-hidden transition-all duration-300 hover:bg-white/10"
            >
              {/* Hover Glow Effect */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[100px] h-[100px] bg-primary/30 rounded-full blur-[50px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              
              <div className="mb-6 inline-block">
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  <feature.icon size={28} />
                </div>
              </div>
              
              <h3 className="text-xl font-semibold text-white mb-3">
                {feature.title}
              </h3>
              
              <p className="text-white/60 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
