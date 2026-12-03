// components/HomeLayout/ProductCard/ProductCard.tsx
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "react-router";
import { Heart, Loader2, ShieldCheck, ShoppingBag } from "lucide-react";
import { useFavorite } from "@/redux/hooks/useFavorite";
import { useCart } from "@/redux/hooks/useCart";
import ShareButton from "@/components/shared/ShareButton";

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  specialPrice?: number;
  hasDiscount: boolean;
  inStock: boolean;
  image: string;
  slug?: string;
  allowOnlinePayment?: boolean;
  allowCashOnDelivery?: boolean;
}

export default function ProductCard({
  id,
  name,
  price,
  specialPrice,
  allowCashOnDelivery,
  inStock,
  image,
  slug,
}: ProductCardProps) {
  const { toggleFavorite, isFavorite, isTogglingId } = useFavorite();
  const { addToCart, isAddingId } = useCart();

  const favActive = isFavorite(id, null);
  const toggling = isTogglingId(id);
  const adding = isAddingId(id);

  const regularPrice = price ?? 0;
  const discountPrice = specialPrice ?? 0;
  const hasValidDiscount = discountPrice > 0 && discountPrice < regularPrice;
  const displayPrice = hasValidDiscount ? discountPrice : regularPrice;
  const discountPercent = hasValidDiscount
    ? Math.round(((regularPrice - discountPrice) / regularPrice) * 100)
    : 0;

  const productData = {
    _id: id,
    title: name,
    slug: slug,
    price: regularPrice,
    discountPrice: hasValidDiscount ? discountPrice : 0,
    stock: 25,
    images: image ? [image] : [],
    isActive: true,
  };

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    await addToCart({
      productId: id,
      variantId: null,
      quantity: 1,
      productName: name,
      product: productData,
    });
  };

  const handleToggleFavorite = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    await toggleFavorite({
      productId: id,
      variantId: null,
      productName: name,
      product: productData,
    });
  };

  return (
    <Card className="group relative overflow-hidden rounded-2xl border border-stone-100 dark:border-stone-800 bg-white dark:bg-stone-950 transition-all duration-300 hover:shadow-xl hover:shadow-stone-200/50 dark:hover:shadow-none hover:border-stone-200 dark:hover:border-stone-700 flex flex-col">
      
      {/* --- Image Section --- */}
      <Link to={`/alldata/${id || slug}`} className="block relative overflow-hidden bg-[#FAFAFA] dark:bg-stone-900">
        <div className="relative aspect-[4/5] sm:aspect-square overflow-hidden">
          <img
            src={image}
            alt={name}
            loading="lazy"
            className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
          />

          {/* Top-Left Badges */}
          <div className="absolute left-2.5 top-2.5 flex flex-col gap-1.5 z-10">
            {hasValidDiscount && discountPercent > 0 && (
              <span className="rounded-full bg-[#1A2238] px-2.5 py-1 text-[10px] font-bold text-white shadow-sm">
                -{discountPercent}%
              </span>
            )}
            {!inStock && (
              <span className="rounded-full bg-stone-800/90 backdrop-blur-sm px-2.5 py-1 text-[10px] font-semibold text-white shadow-sm">
                Sold Out
              </span>
            )}
          </div>

          {/* Advance Payment Badge */}
          {allowCashOnDelivery === false && (
            <div className="absolute bottom-2.5 left-2.5 z-10">
              <Badge className="bg-[#D986A6] hover:bg-[#D986A6] text-white border-0 text-[9px] px-2 py-0.5 rounded-md shadow-sm flex items-center gap-1 whitespace-nowrap">
                <ShieldCheck className="w-3 h-3" />
                Advance
              </Badge>
            </div>
          )}
        </div>
      </Link>

      {/* --- Action Buttons (Top Right) --- */}
      <div className="absolute top-2.5 right-2.5 flex flex-col gap-2 z-20">
        <button
          type="button"
          aria-label={favActive ? "Remove from favorites" : "Add to favorites"}
          onClick={handleToggleFavorite}
          disabled={toggling}
          className="flex h-8 w-8 items-center justify-center rounded-full bg-white/90 dark:bg-stone-900/90 backdrop-blur-md shadow-sm border border-stone-100 dark:border-stone-800 transition-all hover:scale-110 active:scale-95 disabled:opacity-70"
        >
          {toggling ? (
            <Loader2 size={14} className="animate-spin text-[#D986A6]" />
          ) : (
            <Heart
              size={14}
              strokeWidth={2}
              className={`transition-all duration-300 ${
                favActive
                  ? "fill-[#D986A6] text-[#D986A6] scale-110"
                  : "text-stone-600 dark:text-stone-300"
              }`}
            />
          )}
        </button>

        <ShareButton
          url={`/alldata/${id || slug}`}
          title={name}
          image={image}
          variant="icon"
          className="w-8 h-8 !p-0 flex items-center justify-center rounded-full bg-white/90 dark:bg-stone-900/90 backdrop-blur-md shadow-sm border border-stone-100 dark:border-stone-800 hover:scale-110 transition-all"
        />
      </div>

      {/* --- Info Section --- */}
      <div className="p-3.5 sm:p-4 flex-1 flex flex-col gap-2">
        
        {/* Title */}
        <Link to={`/alldata/${id || slug}`} className="block">
          <h3 className="line-clamp-2 text-[13px] sm:text-sm font-medium text-[#1A2238] dark:text-stone-100 transition-colors group-hover:text-[#D986A6] min-h-[36px] leading-snug">
            {name}
          </h3>
        </Link>

        {/* Price & Stock */}
        <div className="flex items-center justify-between mt-auto">
          <div className="flex items-baseline gap-1.5">
            <span className="text-[15px] sm:text-base font-bold text-[#1A2238] dark:text-white">
              ৳{displayPrice.toLocaleString()}
            </span> 
            {hasValidDiscount && (
              <span className="text-[11px] text-stone-400 line-through font-light">
                ৳{regularPrice.toLocaleString()}
              </span>
            )}
          </div>
          
          {inStock && (
            <span className="text-[10px] font-medium text-emerald-700 bg-emerald-50 dark:bg-emerald-950/30 dark:text-emerald-400 px-2 py-0.5 rounded-full border border-emerald-100 dark:border-emerald-900/50">
              In Stock
            </span>
          )}
        </div>

        {/* Add to Cart Button */}
        <Button
          type="button"
          onClick={handleAddToCart}
          disabled={!inStock || adding}
          className="w-full h-10 mt-1 bg-[#1A2238] hover:bg-[#2A3654] text-white text-[12px] font-semibold rounded-xl shadow-sm transition-all duration-300"
        >
          {adding ? (
            <>
              <Loader2 size={15} className="mr-1.5 animate-spin" />
              Adding...
            </>
          ) : (
            <>
              <ShoppingBag size={15} className="mr-1.5" />
              {inStock ? "Add to Cart" : "Out of Stock"}
            </>
          )}
        </Button>
      </div>
    </Card>
  );
}