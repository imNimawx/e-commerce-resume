import React, { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import notify from "../../../Utils/notify";
import { login } from "../../../Store/Slices/authSlices";

export default function LoginOtp({ changePage, phoneNumber }) {
  const [loding, setLoading] = useState(false);
  const [code, setCode] = useState("");
  const [resendTime, setResendTime] = useState(120);
  const dispatch = useDispatch();

  const formatTime = () => {
    const min = Math.floor(resendTime / 60);
    const sec = resendTime % 60;
    return `${min}:${sec < 10 ? "0" + sec : sec}`;
  };

  useEffect(() => {
    if (resendTime <= 0) return;

    const timer = setInterval(() => setResendTime((s) => s - 1), 1000);

    return () => clearInterval(timer);
  }, [resendTime]);

  // handle OTP Code
  const handleOtp = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const data = await fetch(
        `${import.meta.env.VITE_BASE_URL}auth/login-otp`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ phoneNumber, code }),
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
      setLoading(false);
    }
  };

  // handle Resend OTP Code
  const resendCode = async () => {
    setLoading(true);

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
        setResendTime(120);
      }
    } catch (error) {
      console.log(error);
      notify("error", error.message);
    }
    setLoading(false);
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
            تایید شماره همراه
          </h1>
          <p className="text-sm text-text-muted">
            کد تایید ارسال شده به شماره خود را وارد کنید.
          </p>
        </div>

        <form onSubmit={handleOtp} className="flex flex-col gap-5">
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
            <label htmlFor="code" className="text-sm font-medium text-text">
              رمز عبور موقت
            </label>
            <input
              id="code"
              type="text"
              placeholder="کد ارسال شده را وارد کنید"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              required
              className="w-full bg-background border border-border rounded-lg px-4 py-3 text-lg font-bold tracking-widest text-text placeholder:text-sm placeholder:font-normal placeholder:tracking-normal placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
              dir="ltr"
              style={{ textAlign: "center" }}
            />
          </div>

          <button
            type="submit"
            disabled={loding}
            className="w-full bg-primary hover:bg-primary-hover text-white py-3 rounded-lg font-medium transition-all disabled:opacity-70 disabled:cursor-not-allowed mt-2 shadow-md shadow-primary/10"
          >
            {loding ? "لطفاً صبر کنید..." : "تایید"}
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
          onClick={resendCode}
          disabled={loding || resendTime > 0}
          className="w-full bg-primary-soft hover:bg-primary-soft/80 text-primary py-3 rounded-lg font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed border border-primary/10"
        >
          {resendTime > 0
            ? `ارسال دوباره کد (${formatTime()})`
            : "ارسال دوباره"}
        </button>
      </div>
    </div>
  );
}
