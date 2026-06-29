"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { siteData } from "@/config/siteData";

import { HeroSection } from "./HeroSection";
import { FlavorsSection } from "./FlavorsSection";
import { StorySection } from "./StorySection";
import { IngredientsSection } from "./IngredientsSection";
import { TestimonialsSection } from "./TestimonialsSection";
import { SocialSection } from "./SocialSection";
import { MarqueeSection } from "./MarqueeSection";

export function HomeClient() {
  const containerRef = useRef<HTMLDivElement>(null);
  const iceCreamRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    let mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      // Pin the global ice cream container to the viewport
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top top",
        endTrigger: "#ingredients-arch",
        end: "center center",
        pin: "#global-ice-cream",
        pinSpacing: false,
      });

      const getTargetX = (selector: string) => {
        const target = document.querySelector(selector);
        if (!target) return 0;
        const rect = target.getBoundingClientRect();
        return (rect.left + rect.width / 2) - (window.innerWidth * 0.7);
      };

      // 1. Hero -> Flavors (Flavor Target)
      gsap.to(iceCreamRef.current, {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          endTrigger: "#flavor-target",
          end: "center center",
          scrub: 1,
          invalidateOnRefresh: true,
        },
        x: () => getTargetX("#flavor-target"),
        y: "0vh",
        scale: 320 / 600, // exact ratio to fit the 180x220 container
        rotation: 0, // Tilted left to counteract the image's natural right tilt, making it straight
        ease: "sine.inOut"
      });

      // 2. Flavors -> Story
      gsap.fromTo(iceCreamRef.current, 
        {
          x: () => getTargetX("#flavor-target"),
          y: "0vh",
          scale: 220 / 600,
          rotation: -22,
        },
        {
          scrollTrigger: {
            trigger: "#flavor-target",
            start: "center center",
            endTrigger: "#story",
            end: "center center",
            scrub: 1,
            invalidateOnRefresh: true,
          },
          x: "20vw",
          y: "5vh",
          scale: 0.8,
          rotation: 10,
          ease: "sine.inOut",
          immediateRender: false
        }
      );

      // 3. Story -> Ingredients Arch
      gsap.fromTo(iceCreamRef.current,
        {
          x: "20 vw",
          y: "5vh",
          scale: 0.8,
          rotation: 10,
        },
        {
          scrollTrigger: {
            trigger: "#story",
            start: "center center",
            endTrigger: "#ingredients-arch",
            end: "center center",
            scrub: 1,
            invalidateOnRefresh: true,
          },
          x: () => getTargetX("#ingredients-arch"),
          y: "0vh",
          scale: 1,
          rotation: 0,
          ease: "sine.inOut",
          immediateRender: false
        }
      );

      return () => {};
    });

    mm.add("(max-width: 767px)", () => {
       gsap.to(iceCreamRef.current, {
        scrollTrigger: {
          trigger: "#flavors",
          start: "top bottom",
          end: "top top",
          scrub: 1,
        },
        y: "30vh",
        scale: 0.5,
        opacity: 0,
      });
    });

    return () => {
      mm.revert();
    };
  }, []);

  return (
    <div ref={containerRef} className="relative w-full overflow-hidden">
      
      {/* Global Animated Ice Cream */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none z-40 hidden md:block">
        <div id="global-ice-cream" className="absolute top-0 left-0 w-full h-screen">
          <div className="absolute top-1/2 left-[70%] -translate-x-1/2 -translate-y-1/2 w-[400px] h-[600px]">
            <Image
              ref={iceCreamRef}
              src={siteData.images.hero}
              alt="Meltzy Ice Cream"
              fill
              sizes="(max-width: 768px) 100vw, 400px"
              className="object-contain drop-shadow-2xl origin-center"
              priority
            />
          </div>
        </div>
      </div>

      <HeroSection />
      <MarqueeSection />
      <FlavorsSection />
      <StorySection />
      <IngredientsSection />
      <TestimonialsSection />
      <SocialSection />
    </div>
  );
}
