import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ProductCard from "./ProductCard";

export default function Product() {
  const { categoryId } = useParams();

  const [products, setProducts] = useState(null);
  const [page, setPage] = useState(1);
  const [sort, setSort] = useState("-createdAt");
  const [price, setPrice] = useState([0, 10000]);
  const [limit, setLimit] = useState(20);
  const [loading, setLoading] = useState(false);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    (async () => {
      try {
        setLoading(true);
        setProducts(null);

        const productFetch = await fetch(
          `${import.meta.env.VITE_BASE_URL}products?${categoryId == "all" ? "" : `categoryId=${categoryId}&`}page=${page}&limit=${limit}&sort=${sort}&minPrice[gte]=${price[0]}&maxPrice[lte]=${price[1]}`,
          {
            signal: controller.signal,
          },
        );

        const res = await productFetch.json();

        console.log("API RESPONSE:", res);

        if (!productFetch.ok) {
          throw new Error(res.message || "Failed to fetch products");
        }

        setProducts(res.data);
        setCount(res.count);
      } catch (error) {
        if (error.name === "AbortError") return;

        console.log("Product Error:", error);
        setProducts([]);
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    })();

    return () => {
      controller.abort();
    };
  }, [sort, price, limit, page, categoryId]);

  const handleSortChange = (e) => {
    setSort(e.target.value);
    setPage(1);
  };

  const handleMinPriceChange = (e) => {
    const newMin = e.target.value;
    setPrice([newMin, price[1]]);
    setPage(1);
  };

  const handleMaxPriceChange = (e) => {
    const newMax = e.target.value;
    setPrice([price[0], newMax]);
    setPage(1);
  };

  const handleLimitChange = (e) => {
    setLimit(Number(e.target.value));
    setPage(1);
  };

  const item = products?.map((pr) => (
    <ProductCard
      key={pr._id}
      id={pr._id}
      title={pr.title}
      image={import.meta.env.VITE_BASE_FILE + pr.images[0]}
      price={pr.defaultProductVariantId.price}
      priceAfterDiscount={pr.defaultProductVariantId.priceAfterDiscount}
      discountPercent={pr.defaultProductVariantId.discountPercent}
      categoryTitle={pr.categoryId?.title}
      brandTitle={pr.brandId?.title}
      avgRating={pr.avgRating}
    />
  ));

  const totalPages = Math.ceil(count / limit);

  return (
    <div
      dir="rtl"
      className="w-full max-w-7xl mx-auto px-4 py-8 min-h-screen font-sans overflow-hidden"
    >
      <div className="flex items-center justify-between mb-8  ps-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-text">محصولات</h2>
          <p className="text-sm text-text-muted mt-1">
            مشاهده و خرید بهترین محصولات
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-end gap-4 p-4 sm:p-5 mb-8 rounded-2xl bg-surface border border-border shadow-sm">
        <div className="flex flex-col gap-1.5 w-full sm:w-auto">
          <label className="text-sm font-medium text-text">مرتب‌سازی</label>
          <select
            value={sort}
            onChange={handleSortChange}
            className="w-full sm:w-40 bg-background border border-border text-text text-sm rounded-lg focus:ring-2 focus:ring-primary focus:border-primary block p-2.5 outline-none transition-all cursor-pointer"
          >
            <option value="-createdAt">جدیدترین</option>
            <option value="title">الفبا (ا-ی)</option>
            <option value="-title">الفبا (ی-ا)</option>
          </select>
        </div>

        <div className="flex flex-col gap-1.5 w-full sm:w-auto">
          <label className="text-sm font-medium text-text">تعداد در صفحه</label>
          <select
            value={limit}
            onChange={handleLimitChange}
            className="w-full sm:w-32 bg-background border border-border text-text text-sm rounded-lg focus:ring-2 focus:ring-primary focus:border-primary block p-2.5 outline-none transition-all cursor-pointer"
          >
            <option value={5}>۵ عدد</option>
            <option value={10}>۱۰ عدد</option>
            <option value={20}>۲۰ عدد</option>
          </select>
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto flex-1">
          <div className="flex flex-col gap-1.5 flex-1 sm:flex-none">
            <label className="text-sm font-medium text-text">کمترین قیمت</label>
            <input
              type="number"
              value={price[0]}
              onChange={handleMinPriceChange}
              className="w-full sm:w-32 bg-background border border-border text-text text-sm rounded-lg focus:ring-2 focus:ring-primary focus:border-primary block p-2.5 outline-none transition-all"
              placeholder="۰"
            />
          </div>
          <div className="flex flex-col gap-1.5 flex-1 sm:flex-none">
            <label className="text-sm font-medium text-text">
              بیشترین قیمت
            </label>
            <input
              type="number"
              value={price[1]}
              onChange={handleMaxPriceChange}
              className="w-full sm:w-32 bg-background border border-border text-text text-sm rounded-lg focus:ring-2 focus:ring-primary focus:border-primary block p-2.5 outline-none transition-all"
              placeholder="۱۰۰۰۰"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-0 sm:gap-6">
        {loading && (
          <div className="col-span-full flex justify-center py-20">
            <p className="text-primary font-bold animate-pulse text-lg">
              در حال دریافت محصولات...
            </p>
          </div>
        )}

        {!loading && item}

        {!loading && products?.length === 0 && (
          <div className="col-span-full flex justify-center py-20">
            <p className="text-text-muted text-lg">محصولی یافت نشد</p>
          </div>
        )}
      </div>

      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-3 mt-12 pb-20 sm:pb-0">
          <button
            onClick={() => setPage(page - 1)}
            disabled={page === 1 || loading}
            className="bg-surface border border-border text-text hover:bg-primary hover:text-white hover:border-primary px-5 py-2.5 rounded-xl text-sm font-medium transition-all disabled:opacity-50 disabled:pointer-events-none shadow-sm"
          >
            صفحه قبل
          </button>

          <span className="text-sm font-medium text-text-muted px-2">
            صفحه {page} از {totalPages}
          </span>

          <button
            onClick={() => setPage(page + 1)}
            disabled={page >= totalPages || loading}
            className="bg-surface border border-border text-text hover:bg-primary hover:text-white hover:border-primary px-5 py-2.5 rounded-xl text-sm font-medium transition-all disabled:opacity-50 disabled:pointer-events-none shadow-sm"
          >
            صفحه بعد
          </button>
        </div>
      )}
    </div>
  );
}
