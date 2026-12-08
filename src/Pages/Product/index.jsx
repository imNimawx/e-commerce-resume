
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ProductCard from "./ProductCard";

export default function Product() {
  const { categoryId } = useParams();

  // State for products
  const [products, setProducts] = useState(null);
  const [page, setPage] = useState(1);
  const [sort, setSort] = useState("-createdAt");
  const [price, setPrice] = useState([0, 10000]);
  const [limit, setLimit] = useState(20);
  const [loading, setLoading] = useState(false);
  const [count, setCount] = useState(0);

  // Get products
  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        setProducts(null);

        const productFetch = await fetch(
          `${import.meta.env.VITE_BASE_URL}products?${categoryId == "all" ? "" : `categoryId=${categoryId}&`}page=${page}&limit=${limit}&sort=${sort}&minPrice[gte]=${price[0]}&maxPrice[lte]=${price[1]}`
        );

        const res = await productFetch.json();

        // Show backend response for debugging
        console.log("API RESPONSE:", res);

        if (!productFetch.ok) {
          throw new Error(res.message || "Failed to fetch products");
        }

        setProducts(res.data);
        setCount(res.count);
      } catch (error) {
        console.log("Product Error:", error);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    })();
  }, [sort, price, limit, page, categoryId]);

  // Sort handler
  const handleSortChange = (e) => {
    setSort(e.target.value);
    setPage(1);
  };

  // Min price handler
  const handleMinPriceChange = (e) => {
    const newMin = e.target.value;
    setPrice([newMin, price[1]]);
    setPage(1);
  };

  // Max price handler
  const handleMaxPriceChange = (e) => {
    const newMax = e.target.value;
    setPrice([price[0], newMax]);
    setPage(1);
  };

  // Limit handler
  const handleLimitChange = (e) => {
    setLimit(Number(e.target.value));
    setPage(1);
  };

  // Product items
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

  // Pagination
  const totalPages = Math.ceil(count / limit);

  return (
    <div dir="rtl" className="w-full mx-auto px-4 py-9 min-h-screen">
      <h2 className="text-2xl font-bold mb-6">محصولات</h2>

      {/* Filters */}
      <div className="flex flex-wrap items-end gap-4 p-4 mb-8 rounded-xl border border-gray-200">

        {/* Sort */}
        <div className="flex items-center gap-2">
          <label>مرتب‌سازی:</label>
          <select
            value={sort}
            onChange={handleSortChange}
            className="border rounded-lg px-3 py-2"
          >
            <option value="-createdAt">جدیدترین</option>
            <option value="title">الفبا (ا-ی)</option>
            <option value="-title">الفبا (ی-ا)</option>
          </select>
        </div>

        {/* Limit */}
        <div className="flex items-center gap-2">
          <label>تعداد در صفحه:</label>
          <select
            value={limit}
            onChange={handleLimitChange}
            className="border rounded-lg px-3 py-2"
          >
            <option value={5}>۵</option>
            <option value={10}>۱۰</option>
            <option value={20}>۲۰</option>
          </select>
        </div>

        {/* Price Filter */}
        <div className="flex items-center gap-2">
          <label>
            کمترین قیمت:
            <input
              type="number"
              value={price[0]}
              onChange={handleMinPriceChange}
              className="w-28 mr-2 border rounded-lg px-2 py-2"
            />
          </label>

          <label>
            بیشترین قیمت:
            <input
              type="number"
              value={price[1]}
              onChange={handleMaxPriceChange}
              className="w-28 mr-2 border rounded-lg px-2 py-2"
            />
          </label>
        </div>
      </div>

      {/* Products */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {loading && <p>در حال دریافت محصولات...</p>}

        {!loading && item}

        {!loading && products?.length === 0 && (
          <p className="col-span-full text-center py-10">
            محصولی یافت نشد
          </p>
        )}
      </div>

      {/* Pagination */}
      <div className="flex justify-center items-center gap-4 mt-8">
        <button
          onClick={() => setPage(page - 1)}
          disabled={page === 1 || loading}
          className="border rounded-lg px-4 py-2 disabled:opacity-40"
        >
          صفحه قبل
        </button>

        <span>
          صفحه {page} از {totalPages}
        </span>

        <button
          onClick={() => setPage(page + 1)}
          disabled={page >= totalPages || loading}
          className="border rounded-lg px-4 py-2 disabled:opacity-40"
        >
          صفحه بعد
        </button>
      </div>
    </div>
  );
}
