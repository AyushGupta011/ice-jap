"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { ArrowLeft, ArrowRight, ShoppingCart } from "lucide-react";
import { siteData } from "@/config/siteData";

export function FlavorsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="flavors" className="py-24 px-6 md:px-12 lg:px-24 bg-brand-cream relative z-10" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="inline-block bg-brand-light px-4 py-2 rounded-full text-brand-brown font-bold text-sm mb-4"
            >
              フレーバーを見る
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl md:text-5xl font-black text-brand-brown mb-4"
            >
              恋に落ちる価値のある<br />フレーバー
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-brand-brown/70 max-w-lg font-medium"
            >
              あらゆる甘い欲求を満たすために作られた、クリーミーなクラシックと大胆な新しい作品の楽しいコレクション。
            </motion.p>
          </div>
          
          <div className="flex gap-4">
            <button suppressHydrationWarning className="w-12 h-12 rounded-full border border-brand-brown/20 flex items-center justify-center text-brand-brown hover:bg-brand-brown hover:text-white transition-all">
              <ArrowLeft size={20} />
            </button>
            <button suppressHydrationWarning className="w-12 h-12 rounded-full border border-brand-brown flex items-center justify-center text-brand-brown hover:bg-brand-brown hover:text-white transition-all">
              <ArrowRight size={20} />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {siteData.flavors.map((flavor, index) => (
            <motion.div
              key={flavor.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              className="group cursor-pointer"
            >
              <div className="bg-brand-light rounded-2xl p-6 h-[280px] relative flex flex-col items-center justify-center mb-6 overflow-hidden">
                <div className="absolute inset-0 bg-brand-brown/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div 
                  id={index === 1 ? "flavor-target" : undefined}
                  className="w-[180px] h-[220px] relative z-10 group-hover:scale-110 transition-transform duration-500"
                >
                  <Image 
                    src={flavor.image} 
                    alt={flavor.name}
                    fill
                    sizes="180px"
                    className={`object-contain drop-shadow-xl ${index === 1 ? "md:opacity-0" : ""}`}
                  />
                </div>
                <button className="absolute bottom-4 right-4 w-10 h-10 bg-brand-brown rounded-full text-white flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300 z-20">
                  <ShoppingCart size={18} />
                </button>
              </div>
              <div>
                <p className="font-bold text-brand-brown mb-1">{flavor.price}</p>
                <h3 className="font-bold text-brand-brown text-lg mb-2">{flavor.name}</h3>
                <p className="text-sm text-brand-brown/60 line-clamp-2">{flavor.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
