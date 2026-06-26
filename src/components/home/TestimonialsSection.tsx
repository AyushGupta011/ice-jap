"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";
import { siteData } from "@/config/siteData";

export function TestimonialsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const testimonial = siteData.testimonials[0];

  return (
    <section id="testimonials" className="py-24 px-6 md:px-12 lg:px-24 bg-white relative z-10" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="inline-block bg-[#fdf9f1] px-4 py-2 rounded-full text-brand-brown font-bold text-sm mb-4"
            >
              お客様の声
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-3xl md:text-5xl font-black text-brand-brown mb-6"
            >
              幸せなお客様からの<br className="hidden md:block" />甘い言葉
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-brand-brown/70 font-medium"
            >
              お客様がすべてのアイスクリームを楽しんでくださることが私たちの最大の喜びです。Meltzyでの体験について、皆様の声をご紹介します。
            </motion.p>
          </div>
          
          <div className="flex gap-4">
            <button suppressHydrationWarning className="w-12 h-12 rounded-full border border-brand-brown/20 flex items-center justify-center text-brand-brown hover:bg-brand-brown/10 transition-colors">
              <ArrowLeft size={20} />
            </button>
            <button suppressHydrationWarning className="w-12 h-12 rounded-full border border-brand-brown/20 flex items-center justify-center text-brand-brown hover:bg-brand-brown/10 transition-colors">
              <ArrowRight size={20} />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Left side: Image */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="w-full h-[400px] md:h-[500px] relative rounded-[2rem] overflow-hidden"
          >
            <Image 
              src={siteData.testimonials[0].avatar}
              alt="Happy Customer"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </motion.div>

          {/* Right side: Testimonial Card */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full bg-[#fdf9f1] rounded-[2rem] p-8 md:p-12 relative flex flex-col justify-between"
          >
            <div>
              {/* Quote Mark */}
              <div className="text-[120px] leading-none text-brand-brown/5 font-black absolute top-4 left-8 pointer-events-none">
                “
              </div>
              
              {/* Delicious Badge */}
              <div className="absolute right-8 top-12 md:top-20 bg-[#FFD700] text-brand-brown font-bold px-4 py-2 rounded-full rotate-12 text-sm z-10">
                美味しい！
              </div>

              <p className="text-brand-brown font-medium text-lg md:text-xl leading-relaxed mt-16 md:mt-24 relative z-10">
                {testimonial.text}
              </p>
            </div>

            <div className="mt-12 flex items-center gap-4">
              <div className="w-12 h-12 relative rounded-lg overflow-hidden">
                <Image 
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </div>
              <div>
                <p className="font-bold text-brand-brown">{testimonial.name}</p>
                <div className="flex gap-1 mt-1 text-[#FFD700]">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" strokeWidth={0} />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
