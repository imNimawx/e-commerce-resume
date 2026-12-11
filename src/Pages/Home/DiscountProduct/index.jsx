import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

import DiscountCard from "./DiscountCard";

export default function DiscountProducts() {
  const [product, setProduct] = useState([]);

  useEffect(() => {
    (async () => {
      try {
        const response = await fetch(
          `${import.meta.env.VITE_BASE_URL}product-variants?sort=-discountPercent&limit=10&populate=productId,variantId`
        );

        const data = await response.json();

        setProduct(Array.isArray(data.data) ? data.data : []);
      } catch (error) {
        console.log(error);
      }
    })();
  }, []);

  const items = product.map((item) => (
    <SwiperSlide key={item._id} className="h-auto pb-4">
      <DiscountCard
        img={
          import.meta.env.VITE_BASE_FILE +
          item?.productId?.images?.at(0)
        }
        title={item?.productId?.title}
        price={item?.price}
        discountPercent={item?.discountPercent}
        priceAfterDiscount={item?.priceAfterDiscount}
        id={item?.productId?._id}
      />
    </SwiperSlide>
  ));

  return (
    <>
      <style>{`
        .discount-swiper .swiper-pagination {
          bottom: 0px !important;
        }
        .discount-swiper .swiper-pagination-bullet {
          background-color: var(--color-text-muted);
          opacity: 0.3;
          transition: all 0.3s ease;
        }
        .discount-swiper .swiper-pagination-bullet-active {
          background-color: var(--color-primary);
          opacity: 1;
          width: 20px;
          border-radius: 4px;
        }
      `}</style>

      <section dir="rtl" className="max-w-7xl mx-auto px-2 sm:px-4 py-8 sm:py-12 font-sans overflow-hidden">
        <div className="flex items-center justify-between mb-6 sm:mb-8  ps-3 sm:ps-4">
          <div>
            <h2 className="text-xl sm:text-3xl font-bold text-text">
              پیشنهادهای ویژه
            </h2>
            <p className="text-xs sm:text-sm text-text-muted mt-1">تخفیف‌های داغ و محدود</p>
          </div>
        </div>

        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={8}
          slidesPerView={3}
          breakpoints={{
            480: { slidesPerView: 3, spaceBetween: 12 },
            640: { slidesPerView: 4, spaceBetween: 16 },
            960: { slidesPerView: 5, spaceBetween: 20 },
          }}
          loop={product.length > 5}
          autoplay={{
            delay: 4000,
            disableOnInteraction: false,
          }}
          pagination={{ clickable: true }}
          className="discount-swiper py-2 pb-14 -mx-2 px-2 sm:mx-0 sm:px-0"
        >
          {items}
        </Swiper>
      </section>
    </>
  );
}