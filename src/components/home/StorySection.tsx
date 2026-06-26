"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { siteData } from "@/config/siteData";

export function StorySection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="story" className="py-24 px-6 md:px-12 lg:px-24 bg-brand-cream relative z-10" ref={ref}>
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
        
        <div className="w-full md:w-1/2">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="inline-block bg-brand-light px-4 py-2 rounded-full text-brand-brown font-bold text-sm mb-6"
          >
            私たちのストーリー
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl font-black text-brand-brown mb-6 leading-tight"
          >
            甘い瞬間を作る、<br />一度にワンスクープ
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-brand-brown/70 font-medium leading-relaxed mb-8 text-lg"
          >
            Meltzyでは、アイスクリームはデザート以上のものであり、喜びの瞬間であると信じています。新鮮な牛乳、最高級の食材、そして慎重に作られたレシピを使用して、私たちはすべてのスクープを楽しい経験にする豊かでクリーミーな味を作り出します。
          </motion.p>
          
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="bg-brand-brown text-white px-8 py-4 rounded-full font-bold flex items-center gap-3 hover:bg-brand-brown/90 transition-all hover:scale-105 w-max"
          >
            もっと詳しく
            <ArrowRight size={18} />
          </motion.button>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8 }}
          className="w-full md:w-1/2 h-[500px] relative rounded-[2rem] overflow-hidden"
        >
          <Image 
            src={siteData.images.story}
            alt="Meltzy Story"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </motion.div>
        
      </div>
    </section>
  );
}
