import React from "react";
import { useNavigate } from "react-router-dom";
import { BadgeCheck, Headphones, RefreshCw, Truck, Sparkles, ArrowLeft } from "lucide-react";
import MainSlider from "./MainSlider";
import DiscountProducts from "./DiscountProduct";
import CategorySection from "./CategorySection";

const shoppingBenefits = [
  {
    icon: Truck,
    title: "خرید ساده و راحت",
    description: "محصولات موردنظرت رو راحت‌تر پیدا کن.",
  },
  {
    icon: BadgeCheck,
    title: "دسته‌بندی منظم",
    description: "محصولات رو بر اساس دسته‌بندی بررسی کن.",
  },
  {
    icon: RefreshCw,
    title: "پیشنهادهای ویژه",
    description: "تخفیف‌ها و پیشنهادهای فروشگاه رو ببین.",
  },
  {
    icon: Headphones,
    title: "دسترسی سریع",
    description: "از صفحه اصلی به بخش‌های مختلف فروشگاه برو.",
  },
];

function ShoppingBenefits() {
  return (
    <section dir="rtl" className="max-w-7xl mx-auto px-4 py-8 sm:py-12 font-sans">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
        {shoppingBenefits.map(({ icon: Icon, title, description }) => (
          <div
            key={title}
            className="flex items-start gap-3 sm:gap-4 rounded-2xl border border-border bg-surface p-4 sm:p-5 shadow-sm"
          >
            <div className="shrink-0 rounded-xl bg-primary-soft p-2.5 text-primary">
              <Icon size={22} />
            </div>
            <div>
              <h3 className="text-xs sm:text-sm font-bold text-text">{title}</h3>
              <p className="mt-1 text-[10px] sm:text-xs leading-6 text-text-muted">
                {description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function HomeCollectionBanner() {
  const navigate = useNavigate();

  return (
    <section dir="rtl" className="max-w-7xl mx-auto px-4 py-6 sm:py-10 font-sans">
      <div className="relative overflow-hidden rounded-3xl border border-primary/15 bg-primary-soft px-6 py-8 sm:px-12 sm:py-12">
        <div className="absolute -left-12 -top-16 h-48 w-48 rounded-full bg-primary/10 blur-2xl" />
        <div className="relative flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div className="max-w-2xl">
            <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-surface/70 px-3 py-1 text-xs font-bold text-primary">
              <Sparkles size={14} /> انتخاب‌های جویی شاپ
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold leading-relaxed text-text">
              برای روزمرگی‌هات، انتخاب‌های تازه پیدا کن
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-7 text-text-muted">
              بین محصولات فروشگاه بگرد، دسته‌بندی موردعلاقه‌ات رو پیدا کن و خریدت رو ساده‌تر انجام بده.
            </p>
          </div>
          <button
            onClick={() => navigate("/products/all/all-category")}
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-primary px-6 py-3 font-bold text-white shadow-lg shadow-primary/20 transition hover:-translate-y-0.5 hover:bg-primary-hover"
          >
            دیدن همه محصولات
            <ArrowLeft size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <MainSlider />
      <ShoppingBenefits />
      <DiscountProducts />
      <CategorySection />
      <HomeCollectionBanner />
    </>
  );
}
