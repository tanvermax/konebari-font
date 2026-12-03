// components/layout/Brands/BrandsPage.tsx
"use client";
import { useState, useMemo } from "react";
import { Search,  Store, RefreshCw } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useGetActiveBrandsQuery } from "@/redux/features/brand/brand.api";
import BrandCard from "./BrandCard";

export default function BrandsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState<"name" | "count">("count");

  const { data: brandsData, isLoading, isError, refetch } = useGetActiveBrandsQuery({ limit: 100 });

  const brands = useMemo(() => {
    const list = Array.isArray(brandsData) ? brandsData : [];
    return list.filter((b: any) => b && b.name);
  }, [brandsData]);

  const filteredBrands = useMemo(() => {
    let result = [...brands];

    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      result = result.filter((b: any) => (b.name || "").toLowerCase().includes(q));
    }

    result.sort((a: any, b: any) => {
      const aName = a.name || "";
      const bName = b.name || "";

      if (sortBy === "name") return aName.localeCompare(bName);
      
      const aOrder = a.displayOrder ?? 999;
      const bOrder = b.displayOrder ?? 999;
      if (aOrder !== bOrder) return aOrder - bOrder;
      return aName.localeCompare(bName);
    });

    return result;
  }, [brands, searchTerm, sortBy]);

  const totalBrands = brands.length;

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-16 max-w-7xl space-y-8">
        <div className="text-center space-y-4">
          <Skeleton className="h-10 w-64 mx-auto" />
          <Skeleton className="h-12 w-full max-w-md mx-auto" />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
          {Array.from({ length: 10 }).map((_, i) => (
            <Skeleton key={i} className="h-56 rounded-2xl" />
          ))}
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="container mx-auto px-4 py-24 max-w-lg text-center">
        <div className="w-20 h-20 mx-auto rounded-full bg-stone-100 flex items-center justify-center mb-6">
          <Store className="w-10 h-10 text-[#D986A6]" />
        </div>
        <h2 className="text-xl font-serif font-bold text-[#1A2238] mb-2">Failed to Load Brands</h2>
        <p className="text-sm text-stone-500 mb-8">
          We couldn't fetch the brands at this moment. Please try again.
        </p>
        <Button
          onClick={() => refetch()}
          className="bg-[#1A2238] hover:bg-[#2A3654] text-white rounded-full px-8"
        >
          <RefreshCw className="w-4 h-4 mr-2" />
          Retry
        </Button>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-[#FAFAFA] dark:bg-[#0A0A0A] pb-20">
      
      {/* 1. HERO HEADER (Matches CategoriesPage) */}
      <div className="bg-[#1A2238] text-white pt-6 pb-20 px-4 relative overflow-hidden">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-white/5 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-60 h-60 bg-[#D986A6]/20 rounded-full blur-2xl pointer-events-none" />

        <div className="relative max-w-4xl mx-auto text-center space-y-4">
          {/* <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-xs font-medium tracking-wide">
            <Sparkles className="w-3.5 h-3.5 text-[#D986A6]" />
            Trusted Partners
          </div> */}
          <h1 className="text-3xl md:text-5xl font-serif font-medium tracking-tight">
            Our <span className="text-[#D986A6]">Brands</span>
          </h1>
          <p className="text-sm md:text-base text-stone-300 max-w-lg mx-auto font-light">
            Discover {totalBrands}+ carefully selected brands known for their quality and elegance.
          </p>
        </div>
      </div>

      {/* 2. MAIN CONTENT */}
      <div className="relative -mt-8 max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Toolbar (Search & Filter) */}
        <div className="bg-white dark:bg-stone-900 rounded-2xl p-4 shadow-sm border border-stone-100 dark:border-stone-800 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 mb-8">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
            <Input
              placeholder="Search by brand name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-11 h-12 bg-[#FAFAFA] dark:bg-stone-950 border-transparent focus-visible:ring-[#D986A6] rounded-xl text-sm"
            />
          </div>

          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setSortBy("count")}
              className={`h-11 rounded-xl px-5 text-xs font-medium border-stone-200 ${
                sortBy === "count"
                  ? "bg-[#1A2238] text-white hover:bg-[#2A3654] border-0"
                  : "text-stone-600 bg-transparent hover:bg-stone-50"
              }`}
            >
              Popular
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setSortBy("name")}
              className={`h-11 rounded-xl px-5 text-xs font-medium border-stone-200 ${
                sortBy === "name"
                  ? "bg-[#1A2238] text-white hover:bg-[#2A3654] border-0"
                  : "text-stone-600 bg-transparent hover:bg-stone-50"
              }`}
            >
              A-Z
            </Button>
          </div>
        </div>

        {/* Brand Grid */}
        {filteredBrands.length === 0 ? (
          <div className="bg-white dark:bg-stone-900 rounded-3xl p-16 text-center border border-stone-100 dark:border-stone-800">
            <div className="w-20 h-20 mx-auto rounded-full bg-stone-50 dark:bg-stone-800 flex items-center justify-center mb-4">
              <Store className="w-10 h-10 text-stone-300" />
            </div>
            <h2 className="text-lg font-serif font-bold mb-2">No Brands Found</h2>
            <p className="text-sm text-stone-500 mb-6">
              {searchTerm ? `No results for "${searchTerm}".` : "No brands available yet."}
            </p>
            {searchTerm && (
              <Button
                onClick={() => setSearchTerm("")}
                variant="outline"
                className="rounded-full border-stone-200 text-stone-700 hover:text-[#D986A6] hover:border-[#D986A6]/30"
              >
                Clear Search
              </Button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
            {filteredBrands.map((brand: any) => (
              <BrandCard key={brand._id} brand={brand} />
            ))}
          </div>
        )}

      </div>
    </div>
  );
}