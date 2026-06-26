"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { siteData } from "@/config/siteData";

export function SocialSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-24 px-6 md:px-12 lg:px-24 bg-brand-cream relative z-10" ref={ref}>
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-black text-brand-brown mb-6 text-center"
        >
          で甘い瞬間を<br className="md:hidden" />フォロー
        </motion.h2>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-brand-brown/70 font-medium text-center max-w-xl mb-16"
        >
          Meltzyとつながり、最新のスクープ、カラフルなお菓子、そして舞台裏の瞬間を探索してください。
        </motion.p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full">
          {siteData.images.instagram.map((img, index) => (
            <motion.a
              href={siteData.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              className="relative w-full aspect-square rounded-[2rem] overflow-hidden group block"
            >
              <Image 
                src={img}
                alt={`Instagram image ${index + 1}`}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-brand-brown/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
