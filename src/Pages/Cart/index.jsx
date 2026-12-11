import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { addItme, clearCart, removeItem } from "../../Store/Slices/cartSlice";
export default function Cart() {
  const {
    items,
    totalPrice,
    totalPriceAfteDiscount: totalPriceAfterDiscount,
  } = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  if (items.length === 0) {
    return (
      <div
        dir="rtl"
        className="min-h-[70vh] flex flex-col items-center justify-center bg-background font-sans"
      >
        <div className="bg-surface border border-border rounded-3xl p-10 sm:p-16 text-center shadow-sm max-w-md mx-4">
          <h2 className="text-2xl font-bold text-text mb-3">
            سبد خرید شما خالی است
          </h2>
          <p className="text-text-muted mb-6">
            هنوز هیچ محصولی به سبد خرید خود اضافه نکرده‌اید.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      dir="rtl"
      className="w-full max-w-7xl mx-auto px-4 py-8 min-h-screen bg-background font-sans overflow-hidden"
    >
      <div className="flex items-center justify-between mb-8 border-s-4 border-primary ps-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-text">سبد خرید</h2>
          <p className="text-sm text-text-muted mt-1">
            بررسی و ویرایش محصولات انتخابی شما
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 flex flex-col gap-4">
          {items.map((item, index) => {
            const imageUrl = item.productId?.images?.[0]
              ? import.meta.env.VITE_BASE_FILE + item.productId.images[0]
              : "/default-image.jpg";

            return (
              <div
                key={item._id}
                className="bg-surface border border-border rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-center gap-5 shadow-sm hover:shadow-md transition-all duration-300"
              >
                <div className="w-full sm:w-28 h-28 shrink-0 rounded-xl overflow-hidden bg-background border border-border">
                  <img
                    src={imageUrl}
                    alt={item.productId?.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="flex-1 w-full flex flex-col gap-2">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-bold text-text text-sm sm:text-base line-clamp-2">
                      {item.productId?.title || "بدون عنوان"}
                    </h3>
                    <span className="text-xs text-text-muted bg-background px-2 py-1 rounded-md border border-border shrink-0">
                      ردیف {index + 1}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm mt-1">
                    <div className="flex flex-col gap-0.5">
                      <span className="text-xs text-text-muted">قیمت واحد</span>
                      <span className="text-text-muted line-through decoration-text-muted/50 text-xs">
                        {item.price?.toLocaleString("fa-IR")}
                      </span>
                      <span className="font-bold text-text">
                        {item.priceAfterDiscount?.toLocaleString("fa-IR")}
                        <span className="text-xs text-text-muted font-normal ms-1">
                          تومان
                        </span>
                      </span>
                    </div>
                  </div>
                </div>

                <div className="w-full sm:w-auto flex items-center justify-between sm:flex-col sm:items-end gap-4 border-t sm:border-t-0 sm:border-s border-border pt-4 sm:pt-0 sm:ps-5">
                  <div className="flex items-center gap-3 bg-background border border-border rounded-xl p-1 select-none">
                    <button
                      onClick={() => dispatch(removeItem(item._id))}
                      className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-surface text-error font-bold text-xl transition-colors"
                    >
                      -
                    </button>
                    <span className="font-bold text-text min-w-[20px] text-center text-sm">
                      {item.cartQuantity}
                    </span>
                    <button
                      onClick={() => dispatch(addItme(item))}
                      disabled={
                        item.cartQuantity >= (item.quantity ?? Infinity)
                      }
                      className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-surface text-success font-bold text-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      +
                    </button>
                  </div>

                  <div className="flex flex-col items-end">
                    <span className="text-xs text-text-muted mb-0.5">
                      قیمت کل
                    </span>
                    <span className="font-extrabold text-primary text-sm sm:text-base">
                      {(
                        item.priceAfterDiscount * item.cartQuantity
                      ).toLocaleString("fa-IR")}
                      <span className="text-xs font-medium text-text-muted ms-1">
                        تومان
                      </span>
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="lg:col-span-4">
          <div className="bg-surface border border-border rounded-2xl p-6 shadow-sm sticky top-24">
            <h3 className="text-lg font-bold text-text mb-6 border-b border-border pb-3">
              خلاصه فاکتور
            </h3>

            <div className="flex flex-col gap-4 mb-6">
              <div className="flex items-center justify-between text-sm">
                <span className="text-text-muted">تعداد اقلام</span>
                <span className="font-medium text-text">
                  {items.length} عدد
                </span>
              </div>

              <div className="flex items-center justify-between text-sm">
                <span className="text-text-muted">قیمت کل</span>
                <span className="font-medium text-text-muted line-through decoration-text-muted/50">
                  {totalPrice?.toLocaleString("fa-IR")} تومان
                </span>
              </div>

              <div className="flex items-center justify-between border-t border-border pt-4">
                <span className="font-bold text-text">مبلغ قابل پرداخت</span>
                <span className="font-extrabold text-primary text-lg">
                  {totalPriceAfterDiscount?.toLocaleString("fa-IR")}
                  <span className="text-xs font-medium text-text-muted ms-1">
                    تومان
                  </span>
                </span>
              </div>
            </div>

            <button
              onClick={() => dispatch(clearCart())}
              className="w-full bg-error/10 hover:bg-error/20 text-error py-3 rounded-xl font-medium transition-all duration-300 mb-3 border border-error/20"
            >
              خالی کردن سبد خرید
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
