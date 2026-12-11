import React, { useEffect, useState } from "react";
import CategoryCard from "./CategoryCard";

export default function CategorySection() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    (async () => {
      try {
        const response = await fetch(
          `${import.meta.env.VITE_BASE_URL}categories?limit=10&page=1`
        );

        const data = await response.json();

        setCategories(Array.isArray(data.data) ? data.data : []);
      } catch (error) {
        console.log(error);
      }
    })();
  }, []);

  const items = categories.map((item) => (
    <CategoryCard
      id={item._id}
      image={item.image}
      title={item.title}
      key={item._id}
    />
  ));

  return (
    <section dir="rtl" className="max-w-7xl mx-auto px-4 py-12 font-sans overflow-hidden">
      <div className="flex items-center justify-between mb-8   ps-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-text">
            دسته‌بندی محصولات
          </h2>
          <p className="text-sm text-text-muted mt-1">خرید بر اساس دسته‌بندی‌های محبوب</p>
        </div>
      </div>

      <div className="grid grid-cols-5 gap-2 sm:gap-4 md:gap-6 lg:gap-8">
        {items}
      </div>
    </section>
  );
}