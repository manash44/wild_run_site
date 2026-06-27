"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Mountain, Search, User, Moon } from "lucide-react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Destinations", href: "/destinations" },
  { name: "Adventures", href: "/adventures" },
  { name: "Blog", href: "/blog" },
  { name: "Gallery", href: "/gallery" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeLink, setActiveLink] = useState("Home");
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
  });

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-out ${
        isScrolled ? "py-4" : "py-6"
      }`}
    >
      <div className="container mx-auto px-6">
        <div
          className={`flex items-center justify-between rounded-full transition-all duration-300 ${
            isScrolled ? "glass-dark px-6 py-3" : "bg-transparent px-2 py-2"
          }`}
        >
          {/* Logo */}
          <Link href="#" className="flex items-center gap-2 group">
            <div className="bg-primary/20 p-2 rounded-full text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
              <Mountain size={24} />
            </div>
            <span className="text-xl font-bold tracking-wider text-white">
              WILD<span className="text-primary">RUN</span>
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setActiveLink(link.name)}
                className={`relative text-sm font-medium tracking-wide transition-colors hover:text-white ${
                  activeLink === link.name ? "text-white" : "text-white/70"
                }`}
              >
                {link.name}
                {activeLink === link.name && (
                  <motion.div
                    layoutId="active-nav-indicator"
                    className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-primary rounded-full"
                    transition={{ duration: 0.3 }}
                  />
                )}
              </Link>
            ))}
          </div>

          {/* Right Icons */}
          <div className="flex items-center gap-4">
            <button className="text-white/80 hover:text-white transition-colors">
              <Search size={20} />
            </button>
            <button className="text-white/80 hover:text-white transition-colors">
              <User size={20} />
            </button>
            <button className="text-white/80 hover:text-white transition-colors">
              <Moon size={20} />
            </button>
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
