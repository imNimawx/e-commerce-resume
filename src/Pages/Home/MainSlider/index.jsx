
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

        setSlider(result.data);
      } catch (error) {
        console.log(error);
      }
    })();
  }, []);

  const sliderItems = slider.map((item) => (
    <SwiperSlide
      key={item._id}
      onClick={() => navigate(item.href)}
      className="cursor-pointer"
    >
      <img
        src={import.meta.env.VITE_BASE_FILE + item.image}
        alt={item.title}
        className="w-full h-full object-cover"
      />
    </SwiperSlide>
  ));

  return (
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
    >
      {sliderItems}
    </Swiper>
  );
}
