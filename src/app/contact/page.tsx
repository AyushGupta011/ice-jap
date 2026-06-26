"use client";

import { motion } from "framer-motion";
import { siteData } from "@/config/siteData";
import { Mail, Phone, MapPin, Send } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="py-24 px-6 md:px-12 lg:px-24 bg-brand-cream min-h-screen">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-16">
        
        <div className="w-full md:w-1/2">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-5xl md:text-6xl font-black text-brand-brown mb-8"
          >
            お問い合わせ
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-brand-brown/70 font-medium mb-12 text-lg"
          >
            ご質問、フィードバック、または特別なご要望がございましたら、お気軽にお問い合わせください。
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            <div className="flex items-center gap-4 bg-brand-light p-6 rounded-2xl border border-brand-brown/5">
              <div className="w-12 h-12 bg-brand-brown rounded-full flex items-center justify-center text-white">
                <Mail size={20} />
              </div>
              <div>
                <h3 className="font-bold text-brand-brown">メール</h3>
                <p className="text-brand-brown/70">{siteData.contact.email}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4 bg-brand-light p-6 rounded-2xl border border-brand-brown/5">
              <div className="w-12 h-12 bg-brand-brown rounded-full flex items-center justify-center text-white">
                <Phone size={20} />
              </div>
              <div>
                <h3 className="font-bold text-brand-brown">電話番号</h3>
                <p className="text-brand-brown/70">{siteData.contact.phone}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4 bg-brand-light p-6 rounded-2xl border border-brand-brown/5">
              <div className="w-12 h-12 bg-brand-brown rounded-full flex items-center justify-center text-white">
                <MapPin size={20} />
              </div>
              <div>
                <h3 className="font-bold text-brand-brown">住所</h3>
                <p className="text-brand-brown/70">{siteData.contact.address}</p>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="w-full md:w-1/2 bg-brand-light p-8 md:p-12 rounded-[2rem] border border-brand-brown/10"
        >
          <h2 className="text-2xl font-bold text-brand-brown mb-8">メッセージを送信</h2>
          <form className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-brand-brown mb-2">お名前</label>
              <input 
                type="text" 
                className="w-full bg-white border border-brand-brown/20 rounded-xl px-4 py-3 outline-none focus:border-brand-brown transition-colors"
                placeholder="山田 太郎"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-brand-brown mb-2">メールアドレス</label>
              <input 
                type="email" 
                className="w-full bg-white border border-brand-brown/20 rounded-xl px-4 py-3 outline-none focus:border-brand-brown transition-colors"
                placeholder="your@email.com"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-brand-brown mb-2">メッセージ</label>
              <textarea 
                rows={5}
                className="w-full bg-white border border-brand-brown/20 rounded-xl px-4 py-3 outline-none focus:border-brand-brown transition-colors resize-none"
                placeholder="どのようにお手伝いできますか？"
              ></textarea>
            </div>
            <button type="button" className="w-full bg-brand-brown text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-brand-brown/90 transition-colors">
              送信する <Send size={18} />
            </button>
          </form>
        </motion.div>
        
      </div>
    </div>
  );
}
