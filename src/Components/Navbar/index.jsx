import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { logout } from "../../Store/Slices/authSlices";
import ThemeToggle from "../DarkModeToggle";
import { FiShoppingBag } from "react-icons/fi";
import { FileSearch, User } from "lucide-react";

export default function Navbar() {
  const { token } = useSelector((state) => state.auth);
  const cartLength = useSelector((state) => state.cart?.items?.length || 0);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [searchInp, setSearchInp] = useState("");
  const [searchResult, setSearchResult] = useState(null);

  const searchContainerRef = useRef(null);

  // Close search results when clicking outside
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

  // Fetch search results
  useEffect(() => {
    if (typeof searchInp !== "string" || searchInp.length < 3) {
      setSearchResult(null);
      return;
    }

    const fetchSearch = async () => {
      try {
        const response = await fetch(
          `${import.meta.env.VITE_BASE_URL}search?q=${encodeURIComponent(searchInp)}`,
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
        navigate(`/products/${item._id}/${item.title.replaceAll(" ", "-")}`);
        setSearchInp("");
        setSearchResult(null);
      }}
      key={item._id}
      className="flex items-center gap-3 p-3 hover:bg-background rounded-lg cursor-pointer transition-colors border-b border-border/50 last:border-0"
    >
      <div className="w-10 h-10 rounded-md bg-background overflow-hidden shrink-0 flex items-center justify-center border border-border">
        {item.image && (
          <img
            src={import.meta.env.VITE_BASE_FILE + item.image}
            alt={item.title}
            className="w-full h-full object-cover"
          />
        )}
      </div>

      <span className="text-sm font-medium text-text">{item.title}</span>
    </div>
  ));

  // Product search results
  const productItems = searchResult?.products?.map((item) => (
    <div
      onClick={() => {
        navigate(
          `/product-details/${item._id}/${item.title.replaceAll(" ", "-")}`,
        );
        setSearchInp("");
        setSearchResult(null);
      }}
      key={item._id}
      className="flex items-center gap-3 p-3 hover:bg-background rounded-lg cursor-pointer transition-colors border-b border-border/50 last:border-0"
    >
      <div className="w-10 h-10 rounded-md bg-background overflow-hidden shrink-0 flex items-center justify-center border border-border">
        {item.image?.[0] && (
          <img
            src={import.meta.env.VITE_BASE_FILE + item.image[0]}
            alt={item.title}
            className="w-full h-full object-cover"
          />
        )}
      </div>

      <span className="text-sm font-medium text-text">{item.title}</span>
    </div>
  ));

  return (
    <nav className="sticky top-0 z-50 bg-surface/90 backdrop-blur-md border-b border-border shadow-sm transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 sm:gap-6">
        {/* Logo */}
        <Link to="/" className="flex flex-col items-start shrink-0">
          <h1 className="text-xl sm:text-2xl font-bold text-primary leading-tight">
            جویی شاپ
          </h1>
          <h2 className="text-[9px] sm:text-[10px] text-text-muted tracking-widest uppercase font-semibold">
            JOYI SHOP
          </h2>
        </Link>

        {/* Search */}
        <div className="flex-1 max-w-lg relative" ref={searchContainerRef}>
          <div className="relative flex items-center w-full">
            <div className="absolute start-3 text-text-muted pointer-events-none">
              <FileSearch size={20} />
            </div>

            <input
              type="text"
              value={searchInp}
              onChange={(e) => setSearchInp(e.target.value)}
              placeholder="جست و جو کنید..."
              className="w-full bg-background border border-border rounded-full py-2 ps-10 pe-4 text-sm text-text placeholder:text-text-muted focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
            />
          </div>

          {searchInp.length >= 3 && (
            <div className="absolute top-full mt-2 w-full bg-surface border border-border rounded-xl shadow-xl overflow-hidden z-50 max-h-[60vh] overflow-y-auto">
              {searchResult === "NOT FOUND" ? (
                <div className="p-4 text-center text-sm text-text-muted">
                  نتیجه‌ای پیدا نشد
                </div>
              ) : (
                <div className="flex flex-col p-2">
                  {categoryItems}
                  {productItems}

                  {searchResult &&
                    !categoryItems?.length &&
                    !productItems?.length && (
                      <div className="p-4 text-center text-sm text-text-muted">
                        نتیجه‌ای پیدا نشد
                      </div>
                    )}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Navigation Links */}
        <ul className="hidden md:flex items-center gap-6 shrink-0">
          <li>
            <Link
              to="/"
              className="text-sm font-medium text-text-muted hover:text-primary transition-colors"
            >
              خونه
            </Link>
          </li>

          <li>
            <Link
              to="/products/all/all-category"
              className="text-sm font-medium text-text-muted hover:text-primary transition-colors"
            >
              محصولات
            </Link>
          </li>

          <li>
            <Link
              to="/about"
              className="text-sm font-medium text-text-muted hover:text-primary transition-colors"
            >
              درباره ما
            </Link>
          </li>
        </ul>

        {/* User Actions */}
        <div className="flex items-center gap-3 sm:gap-4 shrink-0">
          <div
            onClick={() => navigate("/cart")}
            className="relative cursor-pointer text-text hover:text-primary transition-colors p-1"
          >
            <FiShoppingBag size={22} />

            {cartLength > 0 && (
              <span className="absolute -top-1 -end-1 bg-primary text-white text-[10px] font-bold w-[18px] h-[18px] flex items-center justify-center rounded-full shadow-sm">
                {cartLength}
              </span>
            )}
          </div>

          {!token ? (
            <Link
              to="/auth"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-primary text-white flex items-center justify-center hover:bg-primary-hover transition-all shadow-md shadow-primary/20 hover:scale-105"
              aria-label="ورود و ثبت نام"
            >
              <User size={18} />
            </Link>
          ) : (
            <>
              <Link
                to="/profile"
                className="text-sm font-medium text-text-muted hover:text-primary transition-colors"
              >
                پروفایل
              </Link>

              <button
                onClick={() => dispatch(logout())}
                className="text-sm font-medium text-error hover:text-red-500 transition-colors bg-error/10 hover:bg-error/20 px-3 py-1.5 rounded-lg"
              >
                خروج
              </button>
            </>
          )}

          <div className="hidden sm:block">
            <ThemeToggle />
          </div>
        </div>
      </div>
    </nav>
  );
}
