// components/layout/Brands/BrandCard.tsx
import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

interface BrandCardProps {
  brand: {
    _id?: string;
    name: string;
    slug?: string;
    logo?: string;
    image?: string;
    count?: number;
  };
}

const getInitials = (name: string) => {
  if (!name) return "?";
  const words = name.trim().split(" ");
  if (words.length >= 2) return (words[0][0] + words[1][0]).toUpperCase();
  return name.substring(0, 2).toUpperCase();
};

export default function BrandCard({ brand }: BrandCardProps) {
  const initials = getInitials(brand.name);
  const logoUrl = brand.logo || brand.image;
  const brandParam = brand.slug || brand.name;

  return (
    <Link to={`/shop?brand=${encodeURIComponent(brandParam)}`} className="group block h-full">
      <motion.div
        whileHover={{ y: -4 }}
        transition={{ duration: 0.2 }}
        className="relative flex flex-col items-center h-full bg-white dark:bg-stone-900 rounded-2xl border border-stone-100 dark:border-stone-800 hover:border-[#D986A6]/40 dark:hover:border-[#D986A6]/40 hover:shadow-lg hover:shadow-[#D986A6]/5 transition-all duration-300 overflow-hidden"
      >
        <div className="p-6 w-full flex flex-col items-center flex-1">
          
          {/* Logo / Initials Area */}
          <div className="relative mb-5">
            {logoUrl ? (
              <div className="w-20 h-20 rounded-full overflow-hidden bg-white border border-stone-100 dark:border-stone-800 flex items-center justify-center p-3 shadow-sm group-hover:scale-105 transition-transform duration-300">
                <img
                  src={logoUrl}
                  alt={brand.name}
                  className="w-full h-full object-contain"
                />
              </div>
            ) : (
              <div className="w-20 h-20 rounded-full border border-[#1A2238]/10 bg-[#FAFAFA] dark:bg-stone-800 dark:border-stone-700 flex items-center justify-center text-[#1A2238] dark:text-stone-200 font-serif font-bold text-2xl shadow-sm group-hover:scale-105 transition-transform duration-300">
                {initials}
              </div>
            )}
          </div>

          {/* Brand Info */}
          <div className="text-center flex-1 flex flex-col items-center w-full">
            <h3
              className="text-sm md:text-base font-semibold text-[#1A2238] dark:text-stone-100 line-clamp-1 leading-snug px-2 group-hover:text-[#D986A6] transition-colors"
              title={brand.name}
            >
              {brand.name}
            </h3>
          </div>

          {/* Minimal Hover CTA */}
          <div className="mt-5 flex items-center justify-center gap-1.5 text-[11px] font-semibold tracking-wide uppercase text-stone-400 dark:text-stone-500 group-hover:text-[#1A2238] dark:group-hover:text-white transition-colors w-full">
            <span>Explore</span>
            <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
          </div>
          
        </div>
      </motion.div>
    </Link>
  );
}