"use client";

import { motion } from "framer-motion";
import { siteData } from "@/config/siteData";

export default function PrivacyPolicyPage() {
  return (
    <div className="py-24 px-6 md:px-12 lg:px-24 bg-brand-cream min-h-screen">
      <div className="max-w-4xl mx-auto bg-brand-light p-8 md:p-12 rounded-[2rem] border border-brand-brown/10">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-black text-brand-brown mb-8"
        >
          プライバシーポリシー
        </motion.h1>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="prose prose-lg prose-p:text-brand-brown/80 prose-h2:text-brand-brown max-w-none space-y-6"
        >
          <p>
            Meltzy（以下「当社」といいます）は、お客様の個人情報を保護し、適切に取り扱うことを重要視しています。本プライバシーポリシーでは、当ウェブサイトをご利用いただく際にお預かりする情報の収集、利用、および保護についてご説明いたします。
          </p>

          <h2 className="text-2xl font-bold mt-8 mb-4">1. 収集する情報</h2>
          <p>
            当社は、お客様がニュースレターの登録、お問い合わせフォームの利用、または商品のご注文を行う際に、以下の情報を収集する場合があります：
            <ul className="list-disc pl-6 mt-2">
              <li>氏名</li>
              <li>メールアドレス</li>
              <li>電話番号</li>
              <li>配送先住所</li>
            </ul>
          </p>

          <h2 className="text-2xl font-bold mt-8 mb-4">2. 情報の利用目的</h2>
          <p>
            収集した情報は、以下の目的で利用されます：
            <ul className="list-disc pl-6 mt-2">
              <li>お問い合わせへの対応</li>
              <li>商品の発送および注文状況の通知</li>
              <li>新商品や特別オファーに関するニュースレターの配信（同意いただいた場合のみ）</li>
              <li>サービスの向上およびカスタマーサポートの提供</li>
            </ul>
          </p>

          <h2 className="text-2xl font-bold mt-8 mb-4">3. 情報の保護</h2>
          <p>
            当社は、お客様の個人情報を不正アクセス、紛失、破壊、改ざん、および漏えいから保護するために、適切なセキュリティ対策を講じています。
          </p>

          <h2 className="text-2xl font-bold mt-8 mb-4">4. お問い合わせ</h2>
          <p>
            当社のプライバシーポリシーに関するご質問や懸念がある場合は、以下の連絡先までお問い合わせください：<br />
            <strong>メール：</strong> {siteData.contact.email}
          </p>
        </motion.div>
      </div>
    </div>
  );
}
