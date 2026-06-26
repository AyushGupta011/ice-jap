"use client";

import { motion } from "framer-motion";
import { siteData } from "@/config/siteData";

export default function TermsOfServicePage() {
  return (
    <div className="py-24 px-6 md:px-12 lg:px-24 bg-brand-cream min-h-screen">
      <div className="max-w-4xl mx-auto bg-brand-light p-8 md:p-12 rounded-[2rem] border border-brand-brown/10">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-black text-brand-brown mb-8"
        >
          利用規約
        </motion.h1>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="prose prose-lg prose-p:text-brand-brown/80 prose-h2:text-brand-brown max-w-none space-y-6"
        >
          <p>
            当ウェブサイトをご利用いただきありがとうございます。本利用規約は、Meltzy（以下「当社」）が提供するサービスおよびウェブサイトの利用条件を定めるものです。
          </p>

          <h2 className="text-2xl font-bold mt-8 mb-4">1. 規約の同意</h2>
          <p>
            本ウェブサイトへアクセスし、利用することをもって、お客様は本利用規約に同意したものとみなされます。同意いただけない場合は、当ウェブサイトのご利用をお控えください。
          </p>

          <h2 className="text-2xl font-bold mt-8 mb-4">2. サービスの内容</h2>
          <p>
            当社は、アイスクリームに関する情報提供、オンラインでの注文受付（一部地域のみ）、および関連商品の販売を行っております。サービスの内容は予告なく変更される場合があります。
          </p>

          <h2 className="text-2xl font-bold mt-8 mb-4">3. 知的財産権</h2>
          <p>
            当ウェブサイト上のすべてのコンテンツ（テキスト、画像、ロゴ、デザインなど）の著作権は、当社または適切な権利者に帰属します。無断での複製、転載、改変は固く禁じます。
          </p>

          <h2 className="text-2xl font-bold mt-8 mb-4">4. 免責事項</h2>
          <p>
            当社は、当ウェブサイトの情報が正確かつ最新であるよう努めますが、その完全性を保証するものではありません。当ウェブサイトの利用により生じたいかなる損害についても、当社は責任を負いかねます。
          </p>
          
          <p className="mt-8 pt-8 border-t border-brand-brown/10">
            最終更新日：2026年6月
          </p>
        </motion.div>
      </div>
    </div>
  );
}
