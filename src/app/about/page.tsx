"use client";

import { motion } from "framer-motion";
import { siteData } from "@/config/siteData";

export default function AboutPage() {
  return (
    <div className="py-24 px-6 md:px-12 lg:px-24 bg-brand-cream min-h-screen">
      <div className="max-w-4xl mx-auto">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl md:text-6xl font-black text-brand-brown mb-12"
        >
          私たちについて
        </motion.h1>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="prose prose-lg prose-p:text-brand-brown/80 prose-h2:text-brand-brown max-w-none"
        >
          <h2 className="text-3xl font-bold mb-6">すべてのスクープに喜びを</h2>
          <p className="mb-6">
            Meltzyは、ただアイスクリームを売るだけの場所ではありません。私たちは笑顔を届け、幸せな瞬間を共有する場を提供しています。厳選された地元の農場から仕入れた新鮮なミルクと、世界中から集められた最高級の材料を使用して、一口ごとに感動を与えられるよう努めています。
          </p>
          
          <h2 className="text-3xl font-bold mb-6 mt-12">職人の手作り</h2>
          <p className="mb-6">
            私たちの厨房では、機械に頼らず、熟練した職人が毎日手作りでアイスクリームを製造しています。季節ごとに変わる新しいフレーバーの探求と、昔ながらの伝統的な味の再現に情熱を注いでいます。
          </p>
          
          <div className="bg-brand-light p-8 rounded-2xl mt-12 border border-brand-brown/10">
            <h3 className="text-2xl font-bold text-brand-brown mb-4">品質へのこだわり</h3>
            <ul className="list-disc pl-6 space-y-2 text-brand-brown/80">
              <li>100%自然由来の材料のみを使用</li>
              <li>人工着色料・香料は一切不使用</li>
              <li>地元の酪農家との直接取引</li>
              <li>毎日その日に販売する分だけを製造</li>
            </ul>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
