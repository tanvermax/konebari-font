// components/layout/home/HomePage.tsx
import { useEffect } from "react";
import { Link } from "react-router";
import { useAllpstockQuery } from "@/redux/features/product/product.api";
import { useGetCategoriesQuery } from "@/redux/features/category/category.api";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import type { IProductCard } from "@/redux/features/product/Product.types";
import { ArrowRight } from "lucide-react";
import ProductCard from "../HomeLayout/ProductCard/ProductCard";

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
    <div className="min-h-screen mx-auto max-w-7xl text-foreground">
      {/* ============ Categories ============ */}
      <section className="py-14 sm:py-20">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex items-end justify-between mb-8 pb-3 border-b border-border/30">
            <div>
              <span className="text-xs font-semibold tracking-widest text-rose-500 uppercase">
                Shop by Category
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif tracking-tight mt-1">
                Curated Categories
              </h2>
            </div>
            <Button
              asChild
              variant="link"
              className="text-foreground hover:text-rose-600 p-0 h-auto text-xs sm:text-sm font-normal"
            >
              <Link to="/categories" className="flex items-center gap-1">
                View All <ArrowRight size={14} />
              </Link>
            </Button>
          </div>

          {categoriesLoading ? (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {[...Array(4)].map((_, i) => (
                <Skeleton key={i} className="aspect-[3/4] rounded-2xl" />
              ))}
            </div>
          ) : categories.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground text-sm">
              No categories yet.
            </div>
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {categories.slice(0, 4).map((cat) => (
                <Link
                  key={cat._id}
                  to={`/shop?category=${cat.slug}`}
                  className="group relative overflow-hidden rounded-2xl bg-stone-100 dark:bg-stone-900 aspect-[3/4] ring-1 ring-border/40 hover:ring-rose-300 transition-all duration-300"
                >
                  {cat.image ? (
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-rose-50 to-stone-100 dark:from-stone-800 dark:to-stone-900">
                      <span className="text-5xl font-serif text-rose-300/50">
                        {cat.name.charAt(0)}
                      </span>
                    </div>
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                  <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                    <h3 className="font-serif text-lg sm:text-xl font-medium leading-tight">
                      {cat.name}
                    </h3>
                    {typeof cat.count === "number" && (
                      <p className="text-[11px] text-white/75 font-light mt-1">
                        {cat.count} + Products
                      </p>
                    )}
                  </div>

                  <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-300">
                    <ArrowRight size={14} className="text-white" />
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ============ New Arrivals ============ */}
      <section className="py-12 sm:py-16 bg-white dark:bg-[#0D0D0D] border-t border-border/40">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex items-end justify-between mb-8 pb-3 border-b border-border/30">
            <div>
              <span className="text-xs font-semibold tracking-widest text-rose-500 uppercase">
                Selected Collection
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif tracking-tight mt-1">
                New Arrivals
              </h2>
            </div>
            <Button
              asChild
              variant="link"
              className="text-foreground hover:text-rose-600 p-0 h-auto text-xs sm:text-sm font-normal"
            >
              <Link to="/shop" className="flex items-center gap-1">
                View All <ArrowRight size={14} />
              </Link>
            </Button>
          </div>

          {productsLoading ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 gap-4 sm:gap-6">
              {[...Array(4)].map((_, i) => (
                <Skeleton key={i} className="h-64 sm:h-80 rounded-xl" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 gap-4 sm:gap-6">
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

      {/* ============ Newsletter ============ */}
      <section className="py-16 sm:py-20">
        <div className="container mx-auto px-4 md:px-8">
          <div className="bg-[#192646] text-stone-100 rounded-2xl p-8 sm:p-14 text-center max-w-4xl mx-auto space-y-4">
            <h2 className="text-2xl sm:text-4xl font-serif font-light tracking-wide">
              Experience Authentic Skin Luxury
            </h2>
            <p className="text-stone-400 text-xs sm:text-sm max-w-lg mx-auto font-light leading-relaxed">
              Join our beauty newsletter to receive exclusive offers, skincare
              recommendations, and original product updates directly.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-2 max-w-md mx-auto pt-4">
              <input
                type="email"
                placeholder="Enter your email address"
                className="w-full sm:w-auto flex-1 px-4 py-2.5 rounded-full bg-[#192646] text-stone-100 border border-stone-700 text-xs focus:outline-none focus:border-stone-500"
              />
              <Button className="w-full sm:w-auto rounded-full bg-stone-100 hover:bg-stone-200 text-stone-900 text-xs px-6 h-10 font-medium">
                Subscribe
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}