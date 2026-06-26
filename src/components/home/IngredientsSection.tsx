"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { siteData } from "@/config/siteData";

export function IngredientsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const labels = [
    { text: "スイートクリームと砂糖", position: "top-0 left-[10%]", delay: 0.1 },
    { text: "本物の果物", position: "top-[10%] right-[10%]", delay: 0.2 },
    { text: "サクサクのワッフルコーン", position: "bottom-[20%] left-[5%]", delay: 0.3 },
    { text: "新鮮な牛乳", position: "bottom-[30%] right-[5%]", delay: 0.4 },
  ];

  return (
    <section id="ingredients" className="py-24 px-6 md:px-12 lg:px-24 bg-brand-cream relative z-10" ref={ref}>
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="inline-block bg-brand-light px-4 py-2 rounded-full text-brand-brown font-bold text-sm mb-6"
        >
          純粋で自然
        </motion.div>
        
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl md:text-5xl font-black text-brand-brown mb-6 text-center"
        >
          すべてのスクープに<br className="md:hidden" />高品質な材料を
        </motion.h2>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-brand-brown/70 font-medium text-center max-w-2xl mb-16"
        >
          Meltzyでは、すべてのフレーバーが慎重に選ばれた材料から始まります。新鮮な乳製品、本物の果物、そしてプレミアムなフレーバーを使用して、濃厚で滑らか、そして自然に美味しいアイスクリームを作り出します。
        </motion.p>

        <div id="ingredients-arch" className="relative w-full h-[600px] flex justify-center items-center">
          
          {/* Static Image for mobile, hidden on desktop since global ice cream handles it */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8, y: -50 }}
            animate={isInView ? { opacity: 1, scale: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="w-[300px] h-[450px] relative z-20 md:hidden"
          >
             <Image 
                src={siteData.images.hero}
                alt="Ingredients"
                fill
                sizes="(max-width: 768px) 300px, 400px"
                className="object-contain drop-shadow-2xl"
             />
          </motion.div>

          {/* Background circle for emphasis */}
          <motion.div 
            initial={{ opacity: 0, scale: 0 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 1, delay: 0.3 }}
            className="absolute bottom-0 w-[500px] h-[500px] bg-brand-brown rounded-t-full translate-y-1/3 -z-10"
          ></motion.div>

          {/* Labels */}
          {labels.map((label, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20, scale: 0.8 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.5 + label.delay }}
              className={`hidden md:flex absolute ${label.position} bg-white border-2 border-brand-brown rounded-xl px-4 py-2 font-bold text-brand-brown text-sm z-30 shadow-xl`}
            >
              {label.text}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
