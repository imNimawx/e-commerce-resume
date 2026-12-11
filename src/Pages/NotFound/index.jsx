import React from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div
      dir="rtl"
      className="relative min-h-screen bg-background font-sans flex items-center justify-center px-4 overflow-hidden"
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] bg-primary/20 rounded-full blur-[100px] sm:blur-[150px] pointer-events-none"></div>

      <div className="relative z-10 w-full max-w-md bg-surface/80 backdrop-blur-xl border border-primary/10 rounded-[2rem] p-8 sm:p-12 shadow-[0_20px_60px_-15px_rgba(79,70,229,0.3)] dark:shadow-[0_20px_60px_-15px_rgba(99,102,241,0.2)] text-center">
        
        <h1 className="text-7xl sm:text-9xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary-hover mb-4 drop-shadow-sm">
          ۴۰۴
        </h1>

        <h2 className="text-2xl sm:text-3xl font-bold text-text mb-3">
          صفحه‌ای یافت نشد
        </h2>

        <p className="text-sm sm:text-base text-text-muted leading-relaxed mb-8">
          متأسفیم! صفحه‌ای که به دنبال آن هستید حذف شده یا هرگز وجود نداشته است.
        </p>

        <Link
          to="/"
          className="inline-block w-full sm:w-auto bg-primary hover:bg-primary-hover text-white px-8 py-3.5 rounded-xl font-medium transition-all duration-300 shadow-lg shadow-primary/30 hover:-translate-y-0.5"
        >
          بازگشت به صفحه اصلی
        </Link>

      </div>
    </div>
  );
}