
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ProductCard from "./ProductCard";

export default function Product() {
  const { categoryId } = useParams();

  // States
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);
  const [sort, setSort] = useState("-createdAt");
  const [price, setPrice] = useState([0, 10000]);
  const [limit, setLimit] = useState(20);
  const [loading, setLoading] = useState(false);
  const [count, setCount] = useState(0);

  // Get products
  useEffect(() => {
    const getProducts = async () => {
      try {
        setLoading(true);
        setProducts([]);

        const params = new URLSearchParams({
          page: page,
          limit: limit,
          sort: sort,
          "minPrice[gte]": price[0],
          "maxPrice[lte]": price[1],
          populate: "variantIds",
        });

        if (categoryId !== "all") {
          params.set("categoryId", categoryId);
        }

        const productFetch = await fetch(
          `${import.meta.env.VITE_BASE_URL}products?${params.toString()}`
        );

        if (!productFetch.ok) {
          throw new Error("Failed to fetch products");
        }

        const res = await productFetch.json();

        setProducts(res.data || []);
        setCount(res.count ?? res.total ?? res.results ?? 0);
      } catch (error) {
        console.log(error);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    getProducts();
  }, [sort, price, limit, page, categoryId]);

  // Sort handler
  const handleSortChange = (e) => {
    setSort(e.target.value);
    setPage(1);
  };

  // Min price handler
  const handleMinPriceChange = (e) => {
    const newMin = Number(e.target.value);
    setPrice([newMin, price[1]]);
    setPage(1);
  };

  // Max price handler
  const handleMaxPriceChange = (e) => {
    const newMax = Number(e.target.value);
    setPrice([price[0], newMax]);
    setPage(1);
  };

  // Limit handler
  const handleLimitChange = (e) => {
    setLimit(Number(e.target.value));
    setPage(1);
  };

  // Pagination handlers
  const handleNextPage = () => {
    if (page < Math.ceil(count / limit)) {
      setPage((prev) => prev + 1);
    }
  };

  const handlePrevPage = () => {
    if (page > 1) {
      setPage((prev) => prev - 1);
    }
  };

  // Product items
  const items = products.map((pr) => (
    <ProductCard
      key={pr._id}
      id={pr._id}
      title={pr.title}
      image={
        import.meta.env.VITE_BASE_FILE + pr.images?.[0]
      }
      price={pr.defaultProductVariantId?.price}
      priceAfterDiscount={
        pr.defaultProductVariantId?.priceAfterDiscount
      }
      discountPercent={
        pr.defaultProductVariantId?.discountPercent
      }
      categoryTitle={pr.categoryId?.title}
      brandTitle={pr.brandId?.title}
      avgRating={pr.avgRating}
    />
  ));

  return (
    <div>
      <h2>محصولات</h2>

      {/* Sort */}
      <div>
        <label>مرتب‌سازی: </label>

        <select value={sort} onChange={handleSortChange}>
          <option value="-createdAt">جدیدترین</option>
          <option value="createdAt">قدیمی‌ترین</option>
          <option value="title">نام محصول: صعودی</option>
          <option value="-title">نام محصول: نزولی</option>
        </select>
      </div>

      {/* Price Filter */}
      <div>
        <label>حداقل قیمت: </label>

        <input
          type="number"
          value={price[0]}
          onChange={handleMinPriceChange}
        />

        <label>حداکثر قیمت: </label>

        <input
          type="number"
          value={price[1]}
          onChange={handleMaxPriceChange}
        />
      </div>

      {/* Products Limit */}
      <div>
        <label>تعداد محصولات در صفحه: </label>

        <select value={limit} onChange={handleLimitChange}>
          <option value={10}>10</option>
          <option value={20}>20</option>
          <option value={30}>30</option>
          <option value={50}>50</option>
        </select>
      </div>

      {/* Products */}
      {loading ? (
        <p>در حال دریافت محصولات...</p>
      ) : products.length > 0 ? (
        <div>
          {items}
        </div>
      ) : (
        <p>محصولی پیدا نشد.</p>
      )}

      {/* Pagination */}
      <div>
        <button onClick={handlePrevPage} disabled={page === 1}>
          صفحه قبل
        </button>

        <span>
          صفحه {page} از {Math.max(1, Math.ceil(count / limit))}
        </span>

        <button
          onClick={handleNextPage}
          disabled={page >= Math.ceil(count / limit)}
        >
          صفحه بعد
        </button>
      </div>
    </div>
  );
}
