import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import Loading from "../../Components/Loading";
import { addItme, removeItem } from "../../Store/Slices/cartSlice";

export default function ProductDetails() {
  const { id } = useParams();

  const [product, setProduct] = useState();
  const [productVariants, setProductVariants] = useState();
  const [currentImage, setCurrentImage] = useState(0);

  const dispatch = useDispatch();
  const { items } = useSelector((state) => state.cart);

  useEffect(() => {
    (async () => {
      try {
        const response = await fetch(
          `${import.meta.env.VITE_BASE_URL}products/${id}`,
        );

        const res = await response.json();

        const { productVariantIds, ...otherData } = res.data[0];

        setProduct(otherData);
        setProductVariants(productVariantIds);
      } catch (error) {
        console.log(error);
      }
    })();
  }, [id]);

  if (!product) {
    return <Loading />;
  }

  const imageItem =
    product?.images?.map((item, index) => (
      <img
        key={index}
        onClick={() => setCurrentImage(index)}
        src={import.meta.env.VITE_BASE_FILE + item}
        alt={`thumbnail ${index}`}
        className={`w-16 h-16 sm:w-20 sm:h-20 object-cover rounded-xl cursor-pointer transition-all duration-300 ${
          currentImage === index
            ? "border-2 border-primary shadow-sm shadow-primary/30 scale-105"
            : "border border-border opacity-70 hover:opacity-100 hover:border-primary/50"
        }`}
      />
    )) ?? [];

  const prv = productVariants?.map((item) => {
    const variant = product.variantIds?.find(
      (vr) => vr.toString() === item._id.toString(),
    );

    const cartQuantity =
      items?.find(
        (cartPrv) => cartPrv._id.toString() === item._id.toString(),
      )?.cartQuantity || 0;

    return (
      <div 
        key={item?._id} 
        className="bg-surface border border-border rounded-2xl p-4 sm:p-5 mb-4 shadow-sm hover:shadow-md transition-shadow"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <span className="font-bold text-text text-base sm:text-lg">
                {variant?.value}
              </span>
              <span className="text-xs text-text-muted bg-background px-2 py-1 rounded-md border border-border">
                موجودی: {item?.quantity}
              </span>
            </div>

            <div className="flex items-center gap-3 flex-wrap">
              <span className="text-primary font-extrabold text-lg">
                {Number(item?.priceAfterDiscount).toLocaleString("fa-IR")}
                <span className="text-xs text-text-muted font-normal ms-1">تومان</span>
              </span>

              {item?.discountPercent > 0 && (
                <div className="flex items-center gap-2">
                  <del className="text-sm text-text-muted decoration-text-muted/50">
                    {Number(item?.price).toLocaleString("fa-IR")}
                  </del>
                  <span className="bg-error/10 text-error text-xs font-bold px-2 py-0.5 rounded-md">
                    {item?.discountPercent}٪ تخفیف
                  </span>
                </div>
              )}
            </div>
          </div>

          <div className="shrink-0 w-full sm:w-auto">
            {cartQuantity === 0 ? (
              <button
                onClick={() =>
                  dispatch(addItme({ ...item, productId: product }))
                }
                disabled={cartQuantity === item.quantity}
                className="w-full sm:w-auto bg-primary hover:bg-primary-hover text-white px-6 py-3 sm:py-2.5 rounded-xl text-sm font-medium transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
              >
                افزودن به سبد خرید
              </button>
            ) : (
              <div className="flex items-center justify-between sm:justify-center w-full sm:w-auto gap-4 bg-background border border-border rounded-xl p-1 select-none">
                <button 
                  onClick={() => dispatch(removeItem(item._id))}
                  className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-surface text-text font-bold text-xl transition-colors"
                >
                  -
                </button>

                <span className="font-bold text-text min-w-[20px] text-center">
                  {cartQuantity}
                </span>

                <button
                  onClick={() =>
                    dispatch(addItme({ ...item, productId: product }))
                  }
                  disabled={cartQuantity === item.quantity}
                  className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-surface text-text font-bold text-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  +
                </button>
              </div>
            )}
          </div>

        </div>
      </div>
    );
  });

  return (
    <div dir="rtl" className="w-full max-w-7xl mx-auto px-4 py-8 min-h-screen font-sans overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        
        <div className="lg:col-span-5 flex flex-col gap-4">
          <div className="w-full aspect-square sm:aspect-[4/5] rounded-3xl overflow-hidden bg-surface border border-border shadow-sm">
            <img
              src={
                import.meta.env.VITE_BASE_FILE +
                (product?.images?.[currentImage] || "")
              }
              alt={product?.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
            {imageItem}
          </div>
        </div>

        <div className="lg:col-span-7 flex flex-col">
          
          <div className="flex flex-wrap items-center gap-4 text-sm mb-4 border-b border-border pb-5">
            <span className="flex items-center gap-1 text-warning font-bold bg-warning/10 px-3 py-1.5 rounded-lg">
              {product.avgRating} ★
            </span>
            <span className="text-text-muted">{product.ratingCount} نظر</span>
            <span className="text-text-muted">{product.boughtCount} خریداری شده</span>
          </div>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-text leading-tight mb-4">
            {product.title}
          </h1>

          <div className="flex flex-wrap gap-2 mb-6">
            {product.tags?.map((tag, index) => (
              <span key={index} className="text-xs bg-primary-soft text-primary px-3 py-1 rounded-full border border-primary/10">
                #{tag}
              </span>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-4 mb-8 text-sm">
            <div className="bg-surface border border-border p-3 rounded-xl flex flex-col gap-1">
              <span className="text-text-muted text-xs">دسته‌بندی</span>
              <span className="font-bold text-text">{product.categoryId?.title}</span>
            </div>
            <div className="bg-surface border border-border p-3 rounded-xl flex flex-col gap-1">
              <span className="text-text-muted text-xs">برند</span>
              <span className="font-bold text-text">{product.brandId?.title}</span>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-lg font-bold text-text mb-3">توضیحات محصول</h3>
            <p className="text-sm sm:text-base text-text-muted leading-loose text-justify">
              {product.description}
            </p>
          </div>

          <div className="mt-auto">
            <h3 className="text-xl font-bold text-text mb-4 border-s-4 border-primary ps-3">
              انتخاب نوع محصول
            </h3>
            <div>{prv}</div>
          </div>

        </div>
      </div>
    </div>
  );
}