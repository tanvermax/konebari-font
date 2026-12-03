"use client";

import * as React from "react";
import Autoplay from "embla-carousel-autoplay";
import { Link as RouterLink } from "react-router";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import { Button } from "@/components/ui/button";
import { Sparkles, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import image1 from "../../../assets/images/IMG_9845.png";
import image2 from "../../../assets/images/IMG_9842.png";
import image3 from "../../../assets/images/IMG_9829.png";

// 5টি উচ্চমানের স্কিনকেয়ার ও বিউটি ব্যানার ইমেজ
const bannerSlides = [
  {
    id: 1,
    image: image1,
    subtitle: "100% Authentic K-Beauty",
    title: "Reveal Your Skin's Natural Radiance",
    description: "আসল কোরিয়ান স্কিনকেয়ার এবং ডার্মাটোলজিস্ট টেস্টেড সিরাম দিয়ে আপনার ত্বককে করুন সজীব।",
    buttonText: "Shop Collection",
    link: "/shop?category=skincare",
  },
  {
    id: 2,
    image: image2,
    subtitle: "Hydration Mastery",
    title: "Deep Moisture & Barrier Care",
    description: "শুষ্কতা দূর করে ত্বককে আর্দ্র ও কোমল রাখতে বেছে নিন অ্যাডভান্সড হাইড্রেশন সেট।",
    buttonText: "Explore Serums",
    link: "/shop?concern=hydration",
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=1600&auto=format&fit=crop",
    subtitle: "Pure Ingredients",
    title: "Gentle Formula for Sensitive Skin",
    description: "কোনো প্রকার ক্ষতিকারক কেমিক্যাল ছাড়া প্রাকৃতিক নির্যাস থেকে তৈরি বিশ্বমানের প্রসাধনী।",
    buttonText: "Discover Clean Care",
    link: "/shop?sort=bestseller",
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=1600&auto=format&fit=crop",
    subtitle: "Spotless Glow",
    title: "Targeted Anti-Acne & Dark Spot Care",
    description: "ব্রণ ও ত্বকের যেকোনো দাগ দূর করার জন্য বিশেষ ফর্মুলেটেড ডার্মাটোলজি সলিউশন।",
    buttonText: "View Acne Care",
    link: "/shop?concern=acne-care",
  },
  {
    id: 5,
    image: image3,
    subtitle: "Exclusive Bundles",
    title: "Glass Skin Ritual 3-Step Routine",
    description: "কমপ্লিট স্কিনকেয়ার রুটিন সেটে উপভোগ করুন ২০% পর্যন্ত নিশ্চিত ডিসকাউন্ট।",
    buttonText: "Claim Bundle",
    link: "/shop?category=bundles",
  },
];

export default function HeroBanner() {
  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);

  // Autoplay Plugin setup (4.5 Seconds = 4500ms delay, ekটু স্লো যাতে ইউজার পড়তে পারে)
  const plugin = React.useRef(
    Autoplay({ delay: 4500, stopOnInteraction: false })
  );

  React.useEffect(() => {
    if (!api) return;

    setCurrent(api.selectedScrollSnap());
    api.on("select", () => {
      setCurrent(api.selectedScrollSnap());
    });
  }, [api]);

  return (
    <section className="w-full bg-[#FAFAFA] dark:bg-[#0A0A0A]">
      <div className="relative w-full max-w-7xl mx-auto px-2 sm:px-4 lg:px-8 py-4 sm:py-6">
        
        {/* Main Carousel Container */}
        <div className="relative overflow-hidden rounded-[2rem] bg-white dark:bg-stone-900 border border-stone-200/60 dark:border-stone-800/60 shadow-xl shadow-stone-200/40 dark:shadow-none">
          <Carousel
            setApi={setApi}
            plugins={[plugin.current]}
            className="w-full"
            onMouseEnter={plugin.current.stop}
            onMouseLeave={plugin.current.reset}
          >
            <CarouselContent>
              {bannerSlides.map((slide) => (
                <CarouselItem key={slide.id} className="relative">
                  
                  {/* Slide Layout: Grid (Left: Text, Right: Image) */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[420px] lg:min-h-[520px]">
                    
                    {/* LEFT SIDE: Text Content (Light Background) */}
                    <div className="relative flex flex-col justify-center px-8 sm:px-12 lg:px-16 py-12 lg:py-0 z-10 bg-[#FAFAFA] dark:bg-stone-900 order-2 lg:order-1">
                      
                      {/* Animated Content Group */}
                      <div className="max-w-md space-y-5">
                        
                        {/* Subtitle Badge */}
                        <motion.div
                          key={`sub-${current}`}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.4 }}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#1A2238]/5 dark:bg-white/5 border border-[#1A2238]/10 dark:border-white/10 text-[#1A2238] dark:text-stone-300 text-[10px] sm:text-[11px] font-bold tracking-widest uppercase"
                        >
                          <Sparkles size={12} className="text-[#D986A6]" />
                          <span>{slide.subtitle}</span>
                        </motion.div>

                        {/* Main Title */}
                        <motion.h1
                          key={`title-${current}`}
                          initial={{ opacity: 0, y: 15 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.5, delay: 0.1 }}
                          className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#1A2238] dark:text-white leading-[1.15] font-medium"
                        >
                          {slide.title}
                        </motion.h1>

                        {/* Description */}
                        <motion.p
                          key={`desc-${current}`}
                          initial={{ opacity: 0, y: 15 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.5, delay: 0.2 }}
                          className="text-stone-500 dark:text-stone-400 text-sm sm:text-base font-light leading-relaxed line-clamp-3"
                        >
                          {slide.description}
                        </motion.p>

                        {/* CTA Button */}
                        <motion.div
                          key={`btn-${current}`}
                          initial={{ opacity: 0, y: 15 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.5, delay: 0.3 }}
                          className="pt-4"
                        >
                          <Button
                            asChild
                            className="rounded-full bg-[#1A2238] hover:bg-[#2A3654] text-white text-xs sm:text-sm font-medium px-8 h-12 shadow-lg shadow-[#1A2238]/20 gap-2 border-0 transition-all hover:gap-3"
                          >
                            <RouterLink to={slide.link}>
                              {slide.buttonText}
                              <ArrowRight size={16} />
                            </RouterLink>
                          </Button>
                        </motion.div>

                      </div>
                    </div>

                    {/* RIGHT SIDE: Image (With Gradient Overlap) */}
                    <div className="relative order-1 lg:order-2   w-full overflow-hidden bg-stone-100 dark:bg-stone-800">
                      <img
                        src={slide.image}
                        alt={slide.title}
                        className="w-full lg:h-100 h-50 object-cover object-center transition-transform duration-1000 scale-105 hover:scale-100"
                      />
                      {/* Gradient to blend image with text on desktop */}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#FAFAFA] dark:from-stone-900 via-transparent to-transparent lg:bg-gradient-to-l lg:from-transparent lg:via-transparent lg:to-[#FAFAFA] dark:lg:to-stone-900 opacity-80 lg:opacity-100" />
                    </div>

                  </div>

                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>

          {/* Custom Slide Indicators (Dots) - Centered on Mobile, Right on Desktop */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 lg:left-auto lg:right-10 lg:translate-x-0 z-30 flex items-center gap-2.5">
            {bannerSlides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => api?.scrollTo(idx)}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  current === idx
                    ? "w-8 bg-[#1A2238] dark:bg-white"
                    : "w-2.5 bg-[#1A2238]/20 dark:bg-white/20 hover:bg-[#1A2238]/40"
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}