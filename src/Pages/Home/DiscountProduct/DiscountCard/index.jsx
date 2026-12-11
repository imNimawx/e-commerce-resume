import React from "react";
import { useNavigate } from "react-router-dom";

export default function DiscountCard({
  img,
  id,
  price,
  priceAfterDiscount,
  discountPercent,
  title,
}) {
  const navigate = useNavigate();

  return (
    <div
      dir="rtl"
      onClick={() =>
        navigate(`/product-details/${id}/${title.replaceAll(" ", "-")}`)
      }
      className="group relative cursor-pointer bg-surface border border-border rounded-2xl overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-primary/15 hover:-translate-y-1 h-full flex flex-col text-start"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-background shrink-0">
        <img
          src={img}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        <div className="absolute top-3 start-3 bg-error text-white text-xs font-bold px-2.5 py-1 rounded-lg shadow-lg shadow-error/30 z-10 flex flex-col items-center leading-tight">
          <span>{discountPercent}%</span>
          <span className="text-[10px] font-medium opacity-90">تخفیف</span>
        </div>
      </div>

      <div className="p-4 flex flex-col flex-grow justify-between bg-surface z-10 w-full">
        <h3 className="text-sm sm:text-base font-bold text-text line-clamp-2 leading-relaxed min-h-[3rem]">
          {title}
        </h3>

        <div className="mt-4 flex flex-col gap-1.5 border-t border-border/50 pt-3 w-full">
          {price && (
            <span className="text-xs text-text-muted line-through decoration-text-muted/50 decoration-1">
              {new Intl.NumberFormat("fa-IR").format(price)} تومان
            </span>
          )}

          <div className="flex items-end justify-between w-full">
            <div className="flex flex-col">
              <span className="text-lg font-extrabold text-primary">
                {new Intl.NumberFormat("fa-IR").format(priceAfterDiscount)}
                <span className="text-xs font-medium text-text-muted ms-1">تومان</span>
              </span>
            </div>

            <span className="text-[10px] bg-error/10 text-error px-2 py-0.5 rounded-md font-bold">
              ویژه
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}