import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { logout } from "../../Store/Slices/authSlices";
import ThemeToggle from "../DarkModeToggle";
import { FiShoppingBag } from "react-icons/fi";
const { token } = useSelector((state = state.auth));
const dispatch = useDispatch();
const cartLength = useSelector((state) => state.cart?.items?.length || 0);
const navigate = useNavigate();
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
