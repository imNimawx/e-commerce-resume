
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import Loading from "../../Components/Loading";
import { addItme, removeItem } from "../../Store/Slices/cartSlice";

export default function ProductDetails() {
  const { id } = useParams();

  // State for product details
  const [product, setProduct] = useState();
  const [productVariants, setProductVariants] = useState();
  const [currentImage, setCurrentImage] = useState(0);

  const dispatch = useDispatch();
  const { items } = useSelector((state) => state.cart);

  // Get product details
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

  // Product images
  const imageItem =
    product?.images?.map((item, index) => (
      <img
        key={index}
        onClick={() => setCurrentImage(index)}
        src={import.meta.env.VITE_BASE_FILE + item}
        alt={`thumbnail ${index}`}
      />
    )) ?? [];

  // Product variants
  const prv = productVariants?.map((item) => {
    const variant = product.variantIds?.find(
      (vr) => vr.toString() === item._id.toString(),
    );

    // Get variant quantity in cart
    const cartQuantity =
      items?.find(
        (cartPrv) => cartPrv._id.toString() === item._id.toString(),
      )?.cartQuantity || 0;

    return (
      <div key={item?._id}>
        <div>
          <p>{variant?.value}</p>

          <div>
            <span>
              {item?.priceAfterDiscount?.toLocaleString()} تومان
            </span>

            {item?.discountPercent > 0 && (
              <>
                <del>{item?.price?.toLocaleString()} تومان</del>
                <span>{item?.discountPercent}٪ تخفیف</span>
              </>
            )}
          </div>

          <p>موجودی: {item?.quantity}</p>
        </div>

        {/* Add or change cart quantity */}
        <div>
          {cartQuantity === 0 ? (
            <button
              onClick={() =>
                dispatch(addItme({ ...item, productId: product }))
              }
              disabled={cartQuantity === item.quantity}
            >
              افزودن به سبد خرید
            </button>
          ) : (
            <div>
              <button onClick={() => dispatch(removeItem(item._id))}>
                -
              </button>

              <span>{cartQuantity}</span>

              <button
                onClick={() =>
                  dispatch(addItme({ ...item, productId: product }))
                }
                disabled={cartQuantity === item.quantity}
              >
                +
              </button>
            </div>
          )}
        </div>
      </div>
    );
  });

  // Product details
  return (
    <div dir="rtl">
      {/* Product images */}
      <div>
        <img
          src={
            import.meta.env.VITE_BASE_FILE +
            (product?.images?.[currentImage] || "")
          }
          alt={product?.title}
        />

        <div>{imageItem}</div>
      </div>

      {/* Product information */}
      <div>
        <div>
          <span>{product.avgRating} ★</span>
          <span>{product.ratingCount} نظر</span>
          <span>{product.boughtCount} خریداری شده</span>
        </div>

        {/* Product tags */}
        <div>
          {product.tags?.map((tag, index) => (
            <span key={index}>#{tag}</span>
          ))}
        </div>

        <h2>{product.title}</h2>

        <p>
          دسته‌بندی: {product.categoryId?.title}
        </p>

        <p>
          برند: {product.brandId?.title}
        </p>

        <p>{product.description}</p>

        {/* Product variants */}
        <div>
          <h3>انتخاب نوع محصول</h3>
          {prv}
        </div>
      </div>
    </div>
  );
}
