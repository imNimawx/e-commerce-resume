import React from "react";
import { useNavigate } from "react-router-dom";
import { Star } from "lucide-react";

export default function ProductCard({
  id,
  title,
  image,
  price,
  priceAfterDiscount,
  discountPercent,
  categoryTitle,
  brandTitle,
  avgRating,
}) {
  const navigate = useNavigate();

  return (
    <div
      onClick={() =>
        navigate(
          `/product-details/${id}/${title?.replaceAll(" ", "-")}`
        )
      }
      className="group cursor-pointer flex flex-row sm:flex-col items-center sm:items-stretch bg-surface sm:border sm:border-border sm:rounded-2xl sm:overflow-hidden transition-all duration-300 sm:hover:shadow-xl sm:hover:-translate-y-1 border-b border-border sm:border-b-0 p-3 sm:p-0 gap-4 sm:gap-0"
    >
      {/* تصویر */}
      <div className="relative w-24 h-24 sm:w-full sm:h-auto sm:aspect-[4/5] shrink-0 sm:overflow-hidden bg-background rounded-xl sm:rounded-none">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {discountPercent > 0 && (
          <div className="absolute top-1 start-1 sm:top-3 sm:start-3 bg-error text-white text-[9px] sm:text-xs font-bold px-1.5 py-0.5 sm:px-2.5 sm:py-1 rounded sm:rounded-lg shadow-sm z-10">
            {discountPercent}%
          </div>
        )}
      </div>

      {/* متن و اطلاعات */}
      <div className="flex flex-col flex-grow justify-between h-24 sm:h-auto w-full min-w-0 sm:p-4">
        <div>
          <h3 className="text-xs sm:text-sm md:text-base font-bold text-text line-clamp-2 leading-relaxed group-hover:text-primary transition-colors">
            {title}
          </h3>
          <p className="text-[10px] sm:text-xs text-text-muted mt-1 line-clamp-1 flex items-center gap-1">
            سفارشی <span className="text-[8px] sm:text-[10px]">•</span> {categoryTitle || "دسته‌بندی"} {brandTitle ? ` • ${brandTitle}` : ''}
          </p>
          <div className="flex items-center gap-2 mt-1.5 sm:mt-3">
            <span className="flex items-center gap-1 text-[11px] sm:text-xs font-bold text-warning">
              <Star size={12} className="fill-warning text-warning" />
              {avgRating || 0}
            </span>
          </div>
        </div>

        <div className="mt-auto pt-2 sm:pt-4 flex items-end justify-between w-full">
          <div className="flex flex-col">
            {discountPercent > 0 ? (
              <>
                <span className="text-[10px] sm:text-xs text-text-muted line-through decoration-text-muted/50 mb-0.5">
                  {new Intl.NumberFormat("fa-IR").format(price)}
                </span>
                <span className="text-sm sm:text-base font-extrabold text-text">
                  {new Intl.NumberFormat("fa-IR").format(priceAfterDiscount)}
                  <span className="text-[10px] sm:text-xs font-medium text-text-muted ms-1">تومان</span>
                </span>
              </>
            ) : (
              <span className="text-sm sm:text-base font-extrabold text-text">
                {new Intl.NumberFormat("fa-IR").format(price)}
                <span className="text-[10px] sm:text-xs font-medium text-text-muted ms-1">تومان</span>
              </span>
            )}
          </div>
          <div className="hidden sm:flex items-center gap-1.5 pb-1">
            <span className="w-2.5 h-2.5 rounded-full bg-border"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-error/80"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-text"></span>
          </div>
        </div>
      </div>
    </div>
  );
}