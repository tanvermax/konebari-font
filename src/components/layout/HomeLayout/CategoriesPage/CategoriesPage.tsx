// components/layout/home/HomePage.tsx
import { useEffect } from "react";
import { Link } from "react-router";
import { useAllpstockQuery } from "@/redux/features/product/product.api";
import { useGetCategoriesQuery } from "@/redux/features/category/category.api";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import type { IProductCard } from "@/redux/features/product/Product.types";
import { ArrowRight, Sparkles } from "lucide-react";
import ProductCard from "../ProductCard/ProductCard";

export default function HomepageCategory() {
  const { data: productsData, isLoading: productsLoading } = useAllpstockQuery({
    limit: 8,
    sort: "-createdAt",
    status: "active",
  });

  const { data: categoriesData, isLoading: categoriesLoading } = useGetCategoriesQuery();

  const products: IProductCard[] = productsData?.data || [];
  const categories = Array.isArray(categoriesData) ? categoriesData : [];

  useEffect(() => {
    if (!productsLoading && productsData) {
      window.dispatchEvent(new Event("render-event"));
    }
  }, [productsLoading, productsData]);

  return (
    <div className="min-h-screen container bg-[#FAFAFA] dark:bg-[#0A0A0A] text-foreground">
      
      {/* ============ Categories Section ============ */}
      <section className="py-16 sm:py-24">
        <div className="container mx-auto px-4 md:px-8 max-w-7xl">
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4 border-b border-stone-200 dark:border-stone-800 pb-4">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold tracking-widest text-[#D986A6] uppercase mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                Shop by Category
              </div>
              <h2 className="text-2xl sm:text-4xl font-serif tracking-tight text-[#1A2238] dark:text-stone-100">
                Curated Categories
              </h2>
            </div>
            <Button
              asChild
              variant="link"
              className="text-[#1A2238] dark:text-stone-300 hover:text-[#D986A6] dark:hover:text-[#D986A6] p-0 h-auto text-xs sm:text-sm font-semibold transition-colors flex items-center gap-2 group"
            >
              <Link to="/categories">
                View All Categories 
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </div>

          {/* Categories Grid */}
          {categoriesLoading ? (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {[...Array(4)].map((_, i) => (
                <Skeleton key={i} className="aspect-[3/4] rounded-3xl" />
              ))}
            </div>
          ) : categories.length === 0 ? (
            <div className="text-center py-16 text-stone-400 text-sm border border-dashed rounded-3xl">
              No categories available yet.
            </div>
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {categories.slice(0, 4).map((cat) => (
                <Link
                  key={cat._id}
                  to={`/shop?category=${cat.slug}`}
                  className="group relative overflow-hidden rounded-[2rem] bg-stone-100 dark:bg-stone-900 aspect-[3/4] shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1"
                >
                  {cat.image ? (
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-stone-100 to-stone-200 dark:from-stone-800 dark:to-stone-900">
                      <span className="text-5xl font-serif text-stone-300 dark:text-stone-700">
                        {cat.name.charAt(0)}
                      </span>
                    </div>
                  )}

                  {/* Overlay Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1A2238]/90 via-[#1A2238]/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-300" />

                  {/* Content */}
                  <div className="absolute inset-x-0 bottom-0 p-6 md:p-8 text-white translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    <h3 className="font-serif text-xl sm:text-2xl font-medium leading-tight mb-1">
                      {cat.name}
                    </h3>
                    {typeof cat.count === "number" && (
                      <p className="text-[11px] sm:text-xs text-stone-300 font-medium tracking-wide uppercase">
                        {cat.count} Products
                      </p>
                    )}
                  </div>

                  {/* Hover Arrow Icon */}
                  <div className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 border border-white/20">
                    <ArrowRight size={16} className="text-white" />
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ============ New Arrivals Section ============ */}
      <section className="py-16 sm:py-24 bg-white dark:bg-[#0D0D0D] border-y border-stone-200 dark:border-stone-800">
        <div className="container mx-auto px-4 md:px-8 max-w-7xl">
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4 border-b border-stone-200 dark:border-stone-800 pb-4">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold tracking-widest text-[#D986A6] uppercase mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                Selected Collection
              </div>
              <h2 className="text-2xl sm:text-4xl font-serif tracking-tight text-[#1A2238] dark:text-stone-100">
                New Arrivals
              </h2>
            </div>
            <Button
              asChild
              variant="link"
              className="text-[#1A2238] dark:text-stone-300 hover:text-[#D986A6] dark:hover:text-[#D986A6] p-0 h-auto text-xs sm:text-sm font-semibold transition-colors flex items-center gap-2 group"
            >
              <Link to="/shop">
                View All Products
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </div>

          {/* Products Grid */}
          {productsLoading ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
              {[...Array(4)].map((_, i) => (
                <Skeleton key={i} className="h-72 sm:h-96 rounded-2xl" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
              {products.slice(0, 4).map((product: IProductCard) => (
                <ProductCard
                  allowCashOnDelivery={product.allowCashOnDelivery}
                  allowOnlinePayment={product.allowOnlinePayment}
                  key={product._id}
                  id={product._id}
                  name={product.name}
                  price={product.minPrice ?? 0}
                  specialPrice={product.specialPrice}
                  hasDiscount={product.hasDiscount}
                  inStock={product.inStock}
                  image={
                    product.mainImage ||
                    "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&auto=format&fit=crop"
                  }
                  slug={product.slug}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ============ Newsletter Section ============ */}
      <section className="py-20 sm:py-28">
        <div className="container mx-auto px-4 md:px-8">
          <div className="bg-[#1A2238] text-stone-100 rounded-[2.5rem] p-8 sm:p-16 text-center max-w-5xl mx-auto space-y-6 relative overflow-hidden shadow-2xl shadow-[#1A2238]/20">
            
            {/* Decorative Background Elements */}
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-72 h-72 bg-white/5 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-72 h-72 bg-[#D986A6]/20 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[10px] font-bold tracking-widest uppercase mb-2">
                <Sparkles className="w-3.5 h-3.5 text-[#D986A6]" />
                Join the club
              </div>
              <h2 className="text-3xl sm:text-5xl font-serif font-light tracking-tight">
                Experience Authentic <span className="text-[#D986A6]">Skin Luxury</span>
              </h2>
              <p className="text-stone-400 text-sm sm:text-base max-w-xl mx-auto font-light leading-relaxed">
                Join our beauty newsletter to receive exclusive offers, skincare recommendations, and original product updates directly.
              </p>
              
              <div className="flex flex-col sm:flex-row justify-center items-center gap-3 max-w-md mx-auto pt-6">
                <input
                  type="email"
                  placeholder="Enter your email address"
                  className="w-full sm:w-auto flex-1 px-5 py-3.5 rounded-full bg-white/5 text-white placeholder:text-stone-400 border border-white/10 text-sm focus:outline-none focus:ring-2 focus:ring-[#D986A6]/50 transition-all"
                />
                <Button className="w-full sm:w-auto rounded-full bg-[#D986A6] hover:bg-[#c97391] text-white text-sm px-8 h-12 font-semibold shadow-lg shadow-[#D986A6]/20 transition-all">
                  Subscribe
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}