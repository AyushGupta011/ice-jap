"use client";

import { motion } from "framer-motion";
import { IceCream } from "lucide-react";

export function MarqueeSection() {
  const words = ["最高級の材料", "クリーミーなフレーバー", "手作りのスクープ", "今すぐ注文！", "新鮮な材料"];
  
  return (
    <div className="w-full bg-brand-brown text-brand-light py-4 overflow-hidden flex items-center">
      <motion.div 
        animate={{ x: [0, -1035] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="flex items-center whitespace-nowrap"
      >
        {[...words, ...words, ...words, ...words].map((word, i) => (
          <div key={i} className="flex items-center mx-8">
            <span className="text-lg font-bold tracking-widest">{word}</span>
            <IceCream size={16} className="ml-8 text-[#FFD700]" />
          </div>
        ))}
      </motion.div>
    </div>
  );
}
