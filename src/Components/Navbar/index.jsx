
import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { logout } from "../../Store/Slices/authSlices";
import ThemeToggle from "../DarkModeToggle";
import { FiShoppingBag } from "react-icons/fi";
import { FileSearch } from "lucide-react";

export default function Navbar() {
  const { token } = useSelector((state) => state.auth);
  const cartLength = useSelector(
    (state) => state.cart?.items?.length || 0
  );

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [searchInp, setSearchInp] = useState("");
  const [searchResult, setSearchResult] = useState(null);

  const searchContainerRef = useRef(null);

  // Close searchbar when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(e.target)
      ) {
        setSearchInp("");
        setSearchResult(null);
      }
    };

    window.addEventListener("click", handleClickOutside);

    return () => {
      window.removeEventListener("click", handleClickOutside);
    };
  }, []);

  // Search API
  useEffect(() => {
    if (typeof searchInp !== "string" || searchInp.length < 3) {
      setSearchResult(null);
      return;
    }

    const fetchSearch = async () => {
      try {
        const response = await fetch(
          `${import.meta.env.VITE_BASE_URL}search?q=${searchInp}`
        );

        const result = await response.json();

        if (result.success) {
          setSearchResult(result.data);
        } else {
          setSearchResult("NOT FOUND");
        }
      } catch (error) {
        console.log(error);
      }
    };

    fetchSearch();
  }, [searchInp]);

  // Category search results
  const categoryItems = searchResult?.categories?.map((item) => (
    <div
      onClick={() => {
        navigate(
          `/products/${item._id}/${item.title.replaceAll(" ", "-")}`
        );
        setSearchInp("");
        setSearchResult(null);
      }}
      key={item._id}
    >
      <img
        src={import.meta.env.VITE_BASE_FILE + item.image}
        alt={item.title}
      />
      <span>{item.title}</span>
    </div>
  ));

  // Product search results
  const productItems = searchResult?.products?.map((item) => (
    <div
      onClick={() => {
        navigate(
          `/product-details/${item._id}/${item.title.replaceAll(" ", "-")}`
        );
        setSearchInp("");
        setSearchResult(null);
      }}
      key={item._id}
    >
      <img
        src={import.meta.env.VITE_BASE_FILE + item.image[0]}
        alt={item.title}
      />
      <span>{item.title}</span>
    </div>
  ));

  return (
    <nav>
      <h1>جویی شاپ</h1>
      <h2>JOYI SHOP</h2>

      <ul>
        <li>
          <Link to="/">خونه</Link>
        </li>

        <li>
          <Link to="/products/all/all-category">محصولات</Link>
        </li>

        <li>
          <Link to="/about">درباره ما</Link>
        </li>

        {!token ? (
          <li>
            <Link to="/auth">ورود و ثبت نام</Link>
          </li>
        ) : (
          <li>
            <button onClick={() => dispatch(logout())}>
              خروج
            </button>
          </li>
        )}
      </ul>

      <div>
        <div ref={searchContainerRef}>
          <FileSearch />

          <input
            type="text"
            value={searchInp}
            onChange={(e) => setSearchInp(e.target.value)}
            placeholder="جست و جو کنید"
          />

          {searchInp.length >= 3 && (
            <div>
              {searchResult === "NOT FOUND" ? (
                <p>نتیجه‌ای پیدا نشد</p>
              ) : (
                <>
                  {categoryItems}
                  {productItems}

                  {searchResult &&
                    !categoryItems?.length &&
                    !productItems?.length && (
                      <p>نتیجه‌ای پیدا نشد</p>
                    )}
                </>
              )}
            </div>
          )}
        </div>

        <div onClick={() => navigate("/cart")}>
          {cartLength > 0 && <span>{cartLength}</span>}
          <FiShoppingBag />
        </div>
      </div>

      <div>
        <ThemeToggle />
      </div>
    </nav>
  );
}
