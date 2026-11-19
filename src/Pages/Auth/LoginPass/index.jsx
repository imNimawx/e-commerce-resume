
import React, { useState } from "react";
import notify from "../../../Utils/notify";
import { useDispatch } from "react-redux";
import { login } from "../../../Store/Slices/authSlices";

export default function LoginPass({ phoneNumber, changePage }) {
  const [loading, setloading] = useState(false);
  const [password, setPassword] = useState("");
  const dispatch = useDispatch();

  // handleSubmit button
  const handlePass = async (e) => {
    e.preventDefault();
    setloading(true);

    try {
      const data = await fetch(
        `${import.meta.env.VITE_BASE_URL}auth/login-password`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ phoneNumber, password }),
        }
      );

      const res = await data.json();

      notify(res.success ? "success" : "error", res.message);

      if (res.success) {
        dispatch(login(res.data));
      }
    } catch (error) {
      console.log(error);
      notify("error", error.message);
    } finally {
      setloading(false);
    }
  };

  // handle Otp Code
  const handleOtp = async (e) => {
    e.preventDefault();
    setloading(true);

    try {
      const data = await fetch(
        `${import.meta.env.VITE_BASE_URL}auth/resend-code`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ phoneNumber }),
        }
      );

      const res = await data.json();

      notify(res.success ? "success" : "error", res.message);

      if (res.success) {
        changePage("otp");
      }
    } catch (error) {
      console.log(error);
      notify("error", error.message);
    } finally {
      setloading(false);
    }
  };

  return (
    <div>
      <h1>ورود با رمز عبور</h1>

      <span
        onClick={() => changePage("first")}
      >
        برگشت
      </span>

      <form onSubmit={handlePass}>
        <div>
          <label htmlFor="phoneNumber">شماره همراه</label>
          <input
            id="phoneNumber"
            type="text"
            value={phoneNumber}
            readOnly
          />
        </div>

        <div>
          <label htmlFor="password">رمز عبور</label>
          <input
            id="password"
            type="password"
            placeholder="رمز عبور خود را وارد کنید"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button type="submit" disabled={loading}>
          {loading ? "لطفاً صبر کنید..." : "ورود"}
        </button>
      </form>

      <button
        type="button"
        onClick={handleOtp}
        disabled={loading}
      >
        ورود با رمز عبور موقت
      </button>

      <button
        type="button"
        onClick={() => changePage("forget")}
      >
        فراموشی رمز؟
      </button>
    </div>
  );
}
