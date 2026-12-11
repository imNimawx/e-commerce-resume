import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function MainSlider() {
  const [slider, setSlider] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    (async () => {
      try {
        const mainSlider = await fetch(
          `${import.meta.env.VITE_BASE_URL}sliders`,
          {
            method: "GET",
          }
        );

        const result = await mainSlider.json();

        setSlider(Array.isArray(result.data) ? result.data : []);
      } catch (error) {
        console.log(error);
      }
    })();
  }, []);

  const sliderItems = slider.map((item) => (
    <SwiperSlide
      key={item._id}
      onClick={() => navigate(item.href)}
      className="relative w-full h-full cursor-pointer overflow-hidden"
    >
      <img
        src={import.meta.env.VITE_BASE_FILE + item.image}
        alt={item.title}
        className="absolute inset-0 w-full h-full object-cover object-center"
      />
    </SwiperSlide>
  ));

  return (
    <>
      <style>{`
        .custom-swiper-pagination .swiper-pagination-bullet {
          background-color: var(--color-text-muted);
          opacity: 0.4;
          transition: all 0.3s ease;
        }
        .custom-swiper-pagination .swiper-pagination-bullet-active {
          background-color: var(--color-primary);
          opacity: 1;
          width: 24px;
          border-radius: 6px;
        }
        .custom-swiper-pagination .swiper-button-next,
        .custom-swiper-pagination .swiper-button-prev {
          color: var(--color-text);
          background-color: var(--color-surface);
          width: 44px;
          height: 44px;
          border-radius: 50%;
          box-shadow: 0 4px 12px rgba(0,0,0,0.15);
          opacity: 0;
          transition: all 0.3s ease;
        }
        .custom-swiper-pagination:hover .swiper-button-next,
        .custom-swiper-pagination:hover .swiper-button-prev {
          opacity: 1;
        }
        .custom-swiper-pagination .swiper-button-next:after,
        .custom-swiper-pagination .swiper-button-prev:after {
          font-size: 16px;
          font-weight: bold;
        }
      `}</style>

      <div className="relative w-[95%] sm:w-[92%] lg:w-[90%] h-[70vh] mx-auto rounded-2xl my-4 overflow-hidden font-sans group shadow-lg">
        
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          slidesPerView={1}
          spaceBetween={0}
          loop={slider.length > 1}
          navigation
          pagination={{ clickable: true }}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          className="w-full h-full custom-swiper-pagination"
        >
          {sliderItems}
        </Swiper>

        <div className="absolute inset-0 bg-white/40 dark:bg-black/50 z-10 pointer-events-none"></div>

        <div className="absolute inset-0 flex items-center z-20 pointer-events-none" dir="rtl">
          <div className="w-full px-6 sm:px-10 md:px-16 lg:px-24">
            <div className="max-w-xl text-start flex flex-col items-start">
              
              <span className="inline-block bg-primary-soft text-primary text-[11px] sm:text-xs font-bold px-4 py-1.5 rounded-full mb-4 sm:mb-6 border border-primary/20 shadow-sm">
                مجموعه جدید ۲۰۲۴
              </span>

              <h2 className="text-3xl sm:text-5xl lg:text-7xl font-bold text-text leading-[1.3] mb-4 sm:mb-6 drop-shadow-sm">
                تجربه زندگی <br className="hidden sm:block" />
                مینیمال و مدرن
              </h2>

              <p className="text-sm sm:text-base md:text-lg text-text-muted mb-8 max-w-md leading-relaxed">
                اشیای روزمره‌ی منتخب، طراحی شده برای فضاهای مدرن و امروزی.
              </p>

              <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 w-full sm:w-auto pointer-events-auto">
                <button
                  onClick={() => navigate("/products/all/all-category")}
                  className="w-full sm:w-auto bg-primary hover:bg-primary-hover text-white px-8 py-3.5 rounded-lg font-medium transition-all duration-300 shadow-lg shadow-primary/30 hover:-translate-y-0.5 cursor-pointer"
                >
                  همین حالا خرید کنید
                </button>
                
                <button
                  onClick={() => navigate("/about")}
                  className="w-full sm:w-auto bg-surface hover:bg-background text-text border border-border px-8 py-3.5 rounded-lg font-medium transition-all duration-300 shadow-sm hover:-translate-y-0.5 cursor-pointer"
                >
                  مشاهده مجله
                </button>
              </div>

            </div>
          </div>
        </div>

      </div>
    </>
  );
}