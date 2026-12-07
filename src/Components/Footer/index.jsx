
import React from "react";

export default function Footer() {
  return (
    <footer
      dir="rtl"
      className="bg-surface border-t border-border pt-16 pb-8 mt-auto font-sans transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-8 lg:gap-12">

          <div className="footer-brand flex flex-col items-start">
            <h2 className="text-2xl font-bold text-primary mb-1">جویی شاپ</h2>
            <span className="text-[10px] text-text-muted tracking-widest uppercase font-semibold mb-4">
              JOYI SHOP
            </span>
            <p className="text-sm text-text-muted leading-relaxed text-justify">
              تجربه‌ای متفاوت از خرید آنلاین؛ محصولات مورد نیازت رو راحت و مطمئن
              پیدا کن.
            </p>
          </div>

          <div className="footer-links">
            <h3 className="text-lg font-bold text-text mb-5">دسترسی سریع</h3>
            <ul className="space-y-3">
              <li>
                <a href="/" className="text-sm text-text-muted hover:text-primary transition-colors duration-200 inline-block">
                  صفحه اصلی
                </a>
              </li>
              <li>
                <a href="/products/all/all-category" className="text-sm text-text-muted hover:text-primary transition-colors duration-200 inline-block">
                  محصولات
                </a>
              </li>
              <li>
                <a href="/about" className="text-sm text-text-muted hover:text-primary transition-colors duration-200 inline-block">
                  درباره ما
                </a>
              </li>
              <li>
                <a href="/cart" className="text-sm text-text-muted hover:text-primary transition-colors duration-200 inline-block">
                  سبد خرید
                </a>
              </li>
            </ul>
          </div>

          <div className="footer-support">
            <h3 className="text-lg font-bold text-text mb-5">راهنمای مشتریان</h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-sm text-text-muted hover:text-primary transition-colors duration-200 inline-block">
                  سؤالات متداول
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-text-muted hover:text-primary transition-colors duration-200 inline-block">
                  شرایط و قوانین
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-text-muted hover:text-primary transition-colors duration-200 inline-block">
                  رویه ارسال سفارش
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-text-muted hover:text-primary transition-colors duration-200 inline-block">
                  پیگیری سفارش
                </a>
              </li>
            </ul>
          </div>

          <div className="footer-contact">
            <h3 className="text-lg font-bold text-text mb-5">ارتباط با ما</h3>
            <div className="space-y-3 mb-6">
              <p className="text-sm text-text-muted flex items-center gap-2">
                <span className="font-medium text-text">تلفن:</span> ۰۵۱-۱۲۳۴۵۶۷۸
              </p>
              <p className="text-sm text-text-muted flex items-center gap-2">
                <span className="font-medium text-text">ایمیل:</span>
                <span dir="ltr">info@example.com</span>
              </p>
              <p className="text-sm text-text-muted flex items-center gap-2">
                <span className="font-medium text-text">آدرس:</span> مشهد، ایران
              </p>
            </div>

            <div className="footer-social flex items-center gap-3">
              <a href="#" className="bg-background border border-border text-text-muted hover:text-primary hover:border-primary hover:bg-primary-soft px-4 py-2 rounded-lg text-xs font-medium transition-all duration-300">
                اینستاگرام
              </a>
              <a href="#" className="bg-background border border-border text-text-muted hover:text-primary hover:border-primary hover:bg-primary-soft px-4 py-2 rounded-lg text-xs font-medium transition-all duration-300">
                تلگرام
              </a>
            </div>
          </div>

        </div>

        <div className="footer-bottom border-t border-border mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs sm:text-sm text-text-muted text-center sm:text-right">
            تمامی حقوق این وب‌سایت متعلق به جویی‌شاپ است. © ۱۴۰۵
          </p>
        </div>
      </div>
    </footer>
  );
}
