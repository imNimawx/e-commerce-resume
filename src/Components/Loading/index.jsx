import React from "react";

export default function Loading() {
  return (
    <div
      dir="rtl"
      className="min-h-screen w-full flex flex-col items-center justify-center bg-background font-sans overflow-hidden"
    >
      <div className="relative flex items-center justify-center mb-8">
        <div className="absolute w-24 h-24 sm:w-32 sm:h-32 bg-primary/20 rounded-full blur-xl animate-pulse"></div>

        <div className="w-16 h-16 sm:w-20 sm:h-20 border-4 border-primary/20 border-t-primary border-s-primary rounded-full animate-spin"></div>

        <div className="absolute w-8 h-8 sm:w-10 sm:h-10 border-4 border-primary/10 border-b-primary-hover border-e-primary-hover rounded-full animate-[spin_1.5s_linear_infinite_reverse]"></div>
      </div>

      <div className="flex flex-col items-center gap-3 z-10">
        <h2 className="text-2xl sm:text-3xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary-hover tracking-widest">
          جویی شاپ
        </h2>
        <p className="text-sm sm:text-base text-text-muted animate-pulse font-medium">
          در حال بارگذاری اطلاعات...
        </p>
      </div>
    </div>
  );
}