import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { logout } from "../../Store/Slices/authSlices";
import ThemeToggle from "../DarkModeToggle";
import { FiShoppingBag } from "react-icons/fi";
import { AwardIcon } from "lucide-react";
const { token } = useSelector((state = state.auth));
const dispatch = useDispatch();
const cartLength = useSelector((state) => state.cart?.items?.length || 0);
const navigate = useNavigate();
const [searchInp, setSearchInp] = useState("");
const [searchResult, setSearchResult] = useState("");
const searchContainerRef = useRef(null);

// close searchbar with clicl

useEffect(() => {
  window.addEventListener("click", (e) => {
    if (!e.target.closest(".searchInp")) {
      setSearchInp("");
      setSearchResult(null);
    }
  });
}, []);

// serach API
useEffect(() => {
  if (typeof searchInp !== "string" || searchInp.length < 3) {
    return;
  }
  (async () => {
    try {
      const data = await fetch(
        `${import.meta.env.VITE_BASE_URL}search?q=${searchInp}`,
      );
      const result = await data.json();
      if (result.success) {
        searchResult(result.data);
      } else {
        searchResult("NOT FOUND");
      }
    } catch (error) {
      console.log(error);
      notify("error", error.message);
    }
  })();
}, [searchInp]);

export default function Navbar() {
  return (
    <nav>
      <h1>جویی شاپ</h1>
      <h2>JOYI SHOP</h2>

      <ul>
        <li>
          <Link to="/">خونه </Link>
        </li>
        <li>
          <Link to="/products/all/all-category">محصولات </Link>
        </li>

        <li>
          <Link to="/about">درباه ما </Link>
        </li>
        {!token ? (
          <li>
            <Link to="/auth">ورود و ثبت نام </Link>
          </li>
        ) : (
          <button onClick={() => dispatch(logout())}>خروج </button>
        )}
      </ul>
      <div>
        <div>{/* search Inp */}</div>

        <div
          onClick={() => {
            navigate("/cart");
          }}
        >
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
