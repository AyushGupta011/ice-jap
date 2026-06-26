"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { siteData } from "@/config/siteData";
import { Search, ShoppingBag, Menu, X, IceCream } from "lucide-react";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-50 px-6 py-4 flex items-center justify-between bg-brand-cream/80 backdrop-blur-md"
    >
      <Link href="/" className="flex items-center gap-2 group">
        <div className="w-10 h-10 bg-brand-brown rounded-full flex items-center justify-center text-brand-cream group-hover:scale-105 transition-transform">
          <IceCream size={20} />
        </div>
        <span className="text-xl font-bold tracking-tight text-brand-brown">メルツィー</span>
      </Link>

      <nav className="hidden md:flex items-center gap-8">
        {siteData.navigation.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            className="text-sm font-medium text-brand-brown hover:text-brand-brown/70 transition-colors relative after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-brand-brown after:transition-all hover:after:w-full"
          >
            {item.name}
          </Link>
        ))}
      </nav>

      <div className="flex items-center gap-4">
       
        <button 
          suppressHydrationWarning
          className="md:hidden w-10 h-10 flex items-center justify-center text-brand-brown"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="absolute top-full left-0 right-0 bg-brand-cream border-t border-brand-brown/10 md:hidden overflow-hidden"
          >
            <div className="flex flex-col px-6 py-4 gap-4">
              {siteData.navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="text-lg font-medium text-brand-brown py-2 border-b border-brand-brown/5"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
