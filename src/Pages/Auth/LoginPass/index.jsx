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
        },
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
        },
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
    <div
      dir="rtl"
      className="min-h-screen flex items-center justify-center bg-background p-4 sm:p-8 font-sans transition-colors duration-300"
    >
      <div className="w-full max-w-[440px] bg-surface rounded-card shadow-xl border border-border p-6 sm:p-8">
        <div className="mb-6 flex justify-start">
          <span
            onClick={() => changePage("first")}
            className="text-sm font-medium text-text-muted hover:text-primary transition-colors cursor-pointer select-none flex items-center gap-1"
          >
            <span>&rarr;</span> برگشت
          </span>
        </div>

        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-text mb-2">
            ورود با رمز عبور
          </h1>
          <p className="text-sm text-text-muted">
            برای دسترسی، اطلاعات خود را کامل کنید.
          </p>
        </div>

        <form onSubmit={handlePass} className="flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <label
              htmlFor="phoneNumber"
              className="text-sm font-medium text-text"
            >
              شماره همراه
            </label>
            <input
              id="phoneNumber"
              type="text"
              value={phoneNumber}
              readOnly
              className="w-full bg-background/50 border border-border rounded-lg px-4 py-3 text-sm text-text-muted cursor-not-allowed focus:outline-none"
              dir="ltr"
              style={{ textAlign: "left" }}
            />
          </div>

          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <label
                htmlFor="password"
                className="text-sm font-medium text-text"
              >
                رمز عبور
              </label>
              <button
                type="button"
                onClick={() => changePage("forget")}
                className="text-xs font-medium text-primary hover:text-primary-hover transition-colors"
              >
                فراموشی رمز؟
              </button>
            </div>
            <input
              id="password"
              type="password"
              placeholder="رمز عبور خود را وارد کنید"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full bg-background border border-border rounded-lg px-4 py-3 text-sm text-text placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-primary hover:bg-primary-hover text-white py-3 rounded-lg font-medium transition-all disabled:opacity-70 disabled:cursor-not-allowed mt-2 shadow-md shadow-primary/10"
          >
            {loading ? "لطفاً صبر کنید..." : "ورود"}
          </button>
        </form>

        <div className="relative flex items-center py-6">
          <div className="flex-grow border-t border-border"></div>
          <span className="flex-shrink-0 mx-4 text-text-muted text-[11px] font-medium tracking-wider uppercase">
            یا
          </span>
          <div className="flex-grow border-t border-border"></div>
        </div>

        <button
          type="button"
          onClick={handleOtp}
          disabled={loading}
          className="w-full bg-primary-soft hover:bg-primary-soft/80 text-primary py-3 rounded-lg font-medium transition-all disabled:opacity-70 disabled:cursor-not-allowed border border-primary/10"
        >
          ورود با رمز عبور موقت
        </button>
      </div>
    </div>
  );
}
