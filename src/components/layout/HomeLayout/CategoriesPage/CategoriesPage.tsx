// components/layout/HomeLayout/CategoriesPage/CategoriesPage.tsx
import { useMemo } from "react";
import { Link } from "react-router";
import { motion } from "framer-motion";
import {
  PackageX,

  RefreshCw,
  Grid3X3,
  ChevronRight,
} from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";

import { useGetCategoriesQuery } from "@/redux/features/category/category.api";
import { useGetSubCategoriesQuery } from "@/redux/features/subcategory/subcategory.api";

// ✅ Logo Colors (Navy & Dusty Pink)
// const BRAND_NAVY = "text-[#1A2238] dark:text-stone-100";
// const BRAND_PINK = "text-[#D986A6] dark:text-rose-400";
const BRAND_PINK_BG = "bg-[#D986A6] hover:bg-[#c97391]";
// const BRAND_NAVY_BG = "bg-[#1A2238] hover:bg-[#252f4a]";

const GRADIENTS = [
  "from-[#1A2238] to-[#2A3654]", // Navy
  "from-[#D986A6] to-[#e89dba]", // Pink
  "from-[#1A2238] to-[#D986A6]", // Mixed
  "from-[#2A3654] to-[#4A5A7A]", // Light Navy
];

const CategorySkeleton = () => (
  <div className="space-y-4 mb-10">
    <Skeleton className="h-32 w-full rounded-3xl" />
    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
      {Array.from({ length: 6 }).map((_, i) => (
        <Skeleton key={i} className="aspect-square rounded-2xl" />
      ))}
    </div>
  </div>
);

export default function CategoriesPage() {
  const { data: categoriesData, isLoading: isCatLoading, isError: isCatError, refetch: refetchCat } = useGetCategoriesQuery();
  const { data: subCategoriesData, isLoading: isSubLoading, isError: isSubError, refetch: refetchSub } = useGetSubCategoriesQuery();

  const isLoading = isCatLoading || isSubLoading;
  const isError = isCatError || isSubError;

  // ✅ Grouping Logic
  const categories = useMemo(() => {
    const list = Array.isArray(categoriesData) ? categoriesData : [];
    const subList = Array.isArray(subCategoriesData) ? subCategoriesData : [];

    const mainCategories = list.filter((c: any) => c && c._id && c.name);

    return mainCategories.map((main: any) => {
      const matchedSubs = subList.filter((sub: any) => {
        const subParentId = sub.categoryId?._id || sub.categoryId;
        return subParentId?.toString() === main._id.toString();
      });

      return {
        ...main,
        subCategories: matchedSubs,
      };
    });
  }, [categoriesData, subCategoriesData]);

  const totalProducts = categories.reduce((s: number, c: any) => s + (c.count || 0), 0);

  const handleRefetch = () => {
    refetchCat();
    refetchSub();
  };

  return (
    <div className="relative min-h-screen bg-[#FAFAFA] dark:bg-[#0A0A0A] pb-20">
      
      {/* 1. HERO BANNER (Minimalist Design) */}
      <div className="bg-[#1A2238] text-white pt-6 pb-24 px-4 relative overflow-hidden">
        {/* Decorative subtle circles */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-white/5 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-60 h-60 bg-[#D986A6]/20 rounded-full blur-2xl pointer-events-none" />

        <div className="relative max-w-4xl mx-auto text-center space-y-4">
          {/* <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-xs font-medium tracking-wide">
            <Sparkles className="w-3.5 h-3.5 text-[#D986A6]" />
            Curated For You
          </div> */}
          <h1 className="text-3xl md:text-5xl font-serif font-medium tracking-tight">
            Shop by <span className="text-[#D986A6]">Category</span>
          </h1>
          <p className="text-sm md:text-base text-stone-300 max-w-lg mx-auto font-light">
            Discover our thoughtfully curated collections, designed to bring elegance and care to your everyday routine.
          </p>
          
          <div className="flex items-center justify-center gap-8 pt-6 text-sm">
            <div className="text-center">
              <p className="text-2xl md:text-3xl font-bold text-white">{categories.length}</p>
              <p className="text-xs text-stone-400 uppercase tracking-widest mt-1">Categories</p>
            </div>
            <div className="w-px h-8 bg-white/20" />
            <div className="text-center">
              <p className="text-2xl md:text-3xl font-bold text-white">{totalProducts}+</p>
              <p className="text-xs text-stone-400 uppercase tracking-widest mt-1">Products</p>
            </div>
          </div>
        </div>
      </div>

      {/* 2. MAIN CONTENT AREA */}
      <div className="relative -mt-10 max-w-6xl mx-auto px-4 md:px-8">
        
        {isLoading ? (
          <div className="space-y-8">
            <CategorySkeleton />
            <CategorySkeleton />
          </div>
        ) : isError ? (
          <div className="bg-white dark:bg-stone-900 rounded-3xl p-12 text-center shadow-sm border border-stone-100 dark:border-stone-800">
            <PackageX className="w-12 h-12 mx-auto text-[#D986A6] mb-4" />
            <h2 className="text-lg font-serif font-semibold mb-2">Oops! Something went wrong</h2>
            <Button onClick={handleRefetch} className={`${BRAND_PINK_BG} text-white mt-4`}>
              <RefreshCw className="w-4 h-4 mr-2" /> Try Again
            </Button>
          </div>
        ) : categories.length === 0 ? (
          <div className="bg-white dark:bg-stone-900 rounded-3xl p-12 text-center shadow-sm border border-stone-100 dark:border-stone-800">
            <PackageX className="w-12 h-12 mx-auto text-stone-300 mb-4" />
            <h2 className="text-lg font-serif font-semibold mb-2">No Categories Found</h2>
            <p className="text-sm text-stone-500">Check back soon for our new collections.</p>
          </div>
        ) : (
          /* MAIN CATEGORIES & SUB-CATEGORIES */
          <div className="space-y-12">
            {categories.map((mainCat: any, mainIdx: number) => {
              const gradient = GRADIENTS[mainIdx % GRADIENTS.length];
              
              return (
                <motion.div
                  key={mainCat._id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: mainIdx * 0.1 }}
                  className="bg-white dark:bg-stone-900 rounded-3xl border border-stone-100 dark:border-stone-800 shadow-sm overflow-hidden"
                >
                  {/* Main Category Header Card */}
                  <div className="p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-stone-100 dark:border-stone-800">
                    <div className="flex items-center gap-4">
                      {/* Main Image/Icon Placeholder with Brand Color */}
                      <div className={`w-14 h-14 md:w-16 md:h-16 rounded-2xl flex items-center justify-center text-2xl bg-gradient-to-br ${gradient} text-white shadow-md`}>
                        {mainCat.image ? (
                          <img src={mainCat.image} alt={mainCat.name} className="w-full h-full object-cover rounded-2xl" />
                        ) : (
                          "✨"
                        )}
                      </div>
                      <div>
                        <h2 className="text-xl md:text-2xl font-serif font-semibold text-[#1A2238] dark:text-stone-100">
                          {mainCat.name}
                        </h2>
                        <p className="text-xs md:text-sm text-stone-500 line-clamp-1 mt-1">
                          {mainCat.description || `Explore our wide range of ${mainCat.name} products`}
                        </p>
                      </div>
                    </div>
                    {/* View All Button - Main Category */}
                    <Link
                      to={`/shop?category=${encodeURIComponent(mainCat.name)}`}
                      className="hidden md:inline-flex items-center gap-1 text-sm font-medium text-[#D986A6] hover:text-[#c97391] transition-colors"
                    >
                      View Full Collection <ChevronRight className="w-4 h-4" />
                    </Link>
                  </div>

                  {/* Sub-Categories Grid */}
                  <div className="p-4 md:p-6 bg-stone-50/50 dark:bg-stone-900/50">
                    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3 md:gap-4">
                      
                      {/* Mobile View All Box (Hidden on MD+) */}
                      <Link
                        to={`/shop?category=${encodeURIComponent(mainCat.name)}`}
                        className={`md:hidden group flex flex-col items-center justify-center aspect-square rounded-2xl bg-gradient-to-br ${gradient} text-white shadow-md transition-all duration-300 hover:-translate-y-1`}
                      >
                        <Grid3X3 className="w-6 h-6 mb-1 opacity-90" />
                        <span className="text-[10px] font-semibold">View All</span>
                      </Link>

                      {/* Sub-Category Boxes */}
                      {mainCat.subCategories && mainCat.subCategories.length > 0 ? (
                        mainCat.subCategories.map((sub: any) => (
                          <Link
                            key={sub._id}
                            to={`/shop?subcategory=${encodeURIComponent(sub.name)}`}
                            className="group flex flex-col items-center justify-center p-3 rounded-2xl bg-white dark:bg-stone-800 border border-stone-100 dark:border-stone-700 hover:border-[#D986A6]/50 hover:shadow-md transition-all duration-300 hover:-translate-y-1"
                          >
                            <div className="w-12 h-12 md:w-14 md:h-14 rounded-full overflow-hidden mb-2 bg-stone-50 dark:bg-stone-900 flex items-center justify-center">
                              {sub.image ? (
                                <img src={sub.image} alt={sub.name} className="w-full h-full object-cover" />
                              ) : (
                                <span className="text-xl">🛍️</span>
                              )}
                            </div>
                            <span className="text-[11px] md:text-xs font-medium text-stone-700 dark:text-stone-300 text-center line-clamp-1 group-hover:text-[#1A2238] dark:group-hover:text-white transition-colors">
                              {sub.name}
                            </span>
                          </Link>
                        ))
                      ) : (
                        <div className="col-span-full py-8 flex flex-col items-center justify-center text-stone-400 bg-stone-50 dark:bg-stone-800/50 rounded-2xl border border-dashed border-stone-200 dark:border-stone-700">
                          <span className="text-sm">No sub-categories yet.</span>
                        </div>
                      )}

                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}