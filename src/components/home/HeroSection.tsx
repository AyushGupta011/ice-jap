"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { siteData } from "@/config/siteData";

export function HeroSection() {
  return (
    <section id="hero" className="relative min-h-[90vh] flex items-center px-6 md:px-12 lg:px-24 pt-20">
      <div className="w-full max-w-7xl mx-auto flex flex-col md:flex-row items-center">
        
        {/* Text Content */}
        <div className="w-full md:w-1/2 z-10">
          <motion.h1 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl lg:text-8xl font-black text-brand-brown leading-[1.1] mb-6"
          >
            あなたのお気に入りの<br />
            スクープが<br />
            待っています！
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg text-brand-brown/80 max-w-md mb-8 leading-relaxed font-medium"
          >
            一口ごとに喜びをもたらすために作られた、最もクリーミーで夢のようなアイスクリームをお楽しみください。定番のフレーバーから大胆な新しい作品まで、あなたにぴったりのスクープが見つかるのを待っています。
          </motion.p>
          
          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="bg-brand-brown text-brand-light px-8 py-4 rounded-full font-bold md:mb-5 flex items-center gap-3 hover:bg-brand-brown/90 transition-all hover:scale-105"
          >
            フレーバーを見る
            <span className="bg-brand-light/20 p-1 rounded-full">
              <ArrowRight size={18} />
            </span>
          </motion.button>
        </div>

        {/* Circular Text Element */}
        <div className="hidden md:flex w-1/2 justify-center relative">
           {/* The global ice cream is positioned here on desktop */}
           <motion.div 
             animate={{ rotate: 360 }}
             transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
             className="absolute w-[450px] h-[450px] border border-brand-brown/20 rounded-full flex items-center justify-center pointer-events-none"
           >
             {/* Text curved around circle could go here, but a simple border works for the aesthetic */}
             <div className="absolute inset-0 rounded-full border-2 border-dashed border-brand-brown/30 animate-spin-slow"></div>
           </motion.div>
        </div>

        {/* Stats Content - Right Side */}
        <div className="hidden lg:flex flex-col gap-12 absolute right-12 top-1/2 -translate-y-1/2">
          <motion.div 
             initial={{ opacity: 0, x: 50 }}
             animate={{ opacity: 1, x: 0 }}
             transition={{ duration: 0.6, delay: 0.8 }}
             className="flex flex-col gap-2 max-w-[250px]"
          >
            <div className="flex items-center gap-3">
              <span className="w-12 h-12 rounded-full border-2 border-brand-brown flex items-center justify-center">
                🌿
              </span>
              <h3 className="text-4xl font-black text-brand-brown">100%</h3>
            </div>
            <p className="text-sm text-brand-brown/70 font-medium">
              私たちのアイスクリームは、比類のない風味と品質のために最高級の材料を使用して毎日手作りされています。
            </p>
          </motion.div>

          <div className="w-full h-[1px] bg-brand-brown/10"></div>

          <motion.div 
             initial={{ opacity: 0, x: 50 }}
             animate={{ opacity: 1, x: 0 }}
             transition={{ duration: 0.6, delay: 1 }}
             className="flex flex-col gap-2 max-w-[250px]"
          >
            <div className="flex items-center gap-3">
              <span className="w-12 h-12 rounded-full border-2 border-brand-brown flex items-center justify-center">
                🍨
              </span>
              <h3 className="text-4xl font-black text-brand-brown">10+</h3>
            </div>
            <p className="text-sm text-brand-brown/70 font-medium">
              あらゆる欲求を満たす、ユニークでクラシックなフレーバーの楽しいラインナップ。
            </p>
          </motion.div>
        </div>

        {/* Mobile Ice Cream Image */}
        <div className="md:hidden w-full h-[400px] relative mt-12">
          <Image
            src={siteData.images.hero}
            alt="Meltzy Ice Cream"
            fill
            sizes="100vw"
            className="object-contain drop-shadow-2xl"
            priority
          />
        </div>
      </div>
    </section>
  );
}
