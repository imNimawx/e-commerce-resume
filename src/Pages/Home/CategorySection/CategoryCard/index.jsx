import React from "react";
import { useNavigate } from "react-router-dom";

export default function CategoryCard({ id, image, title }) {
  const navigate = useNavigate();

  return (
    <div
      onClick={() =>
        navigate(`/products/${id}/${title.replaceAll(" ", "-")}`)
      }
      className="group cursor-pointer flex flex-col items-center gap-3 sm:gap-4"
    >
      <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full overflow-hidden bg-background border-2 border-transparent group-hover:border-primary group-hover:shadow-[0_0_20px_rgba(79,70,229,0.3)] transition-all duration-300">
        <img
          src={import.meta.env.VITE_BASE_FILE + image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>

      <h3 className="text-sm sm:text-base font-bold text-text group-hover:text-primary transition-colors text-center line-clamp-1">
        {title}
      </h3>
    </div>
  );
}