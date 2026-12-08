
import React from "react";
import { useNavigate } from "react-router-dom";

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
    >
      <img src={image} alt={title} />

      <h3>{title}</h3>

      <p>دسته‌بندی: {categoryTitle}</p>

      <p>برند: {brandTitle}</p>

      <p>امتیاز: {avgRating || 0}</p>

      {discountPercent > 0 ? (
        <>
          <p>
            قیمت اصلی: {Number(price).toLocaleString("fa-IR")} تومان
          </p>

          <p>
            تخفیف: {discountPercent}%
          </p>

          <p>
            قیمت با تخفیف:{" "}
            {Number(priceAfterDiscount).toLocaleString("fa-IR")} تومان
          </p>
        </>
      ) : (
        <p>
          قیمت: {Number(price).toLocaleString("fa-IR")} تومان
        </p>
      )}
    </div>
  );
}
