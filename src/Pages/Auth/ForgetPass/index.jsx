import React, { useState, useEffect } from "react";
import notify from "../../../Utils/notify";
import useFormFields from "../../../Hooks/useFormFields";

export default function ForgetPass({ changePage, changePhoneNumber }) {
  const [loading, setLoading] = useState(false);
  const [resendTime, setResendTime] = useState(0);

  const [fields, handleChange, setFields] = useFormFields({
    phoneNumber: "",
    code: "",
    newPassword: "",
    confirmPassword: "",
  });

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

  // resend OTP code
  const resendCode = async () => {
    setLoading(true);

    try {
      const data = await fetch(
        `${import.meta.env.VITE_BASE_URL}auth/resend-code`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ phoneNumber: fields.phoneNumber }),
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
    } finally {
      setLoading(false);
    }
  };

  // handle OTP code and reset password
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const data = await fetch(
        `${import.meta.env.VITE_BASE_URL}auth/forget-password`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(fields),
        },
      );

      const res = await data.json();

      notify(res.success ? "success" : "error", res.message);

      if (res.success) {
        changePhoneNumber(fields.phoneNumber);
        changePage("password");
      }
    } catch (error) {
      console.log(error);
      notify("error", error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      dir="rtl"
      className="min-h-screen flex items-center justify-center bg-background p-4 sm:p-8 font-sans transition-colors duration-300"
    >
      <div className="w-full max-w-[440px] bg-surface rounded-card shadow-xl border border-border p-6 sm:p-8">
        <div className="mb-6 flex justify-start">
          <button
            type="button"
            onClick={() => changePage("first")}
            className="text-sm font-medium text-text-muted hover:text-primary transition-colors cursor-pointer select-none flex items-center gap-1 bg-transparent border-none outline-none"
          >
            <span>&rarr;</span> بازگشت
          </button>
        </div>

        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-text mb-2">
            فراموشی رمز عبور
          </h1>
          <p className="text-sm text-text-muted">
            برای بازیابی رمز عبور، اطلاعات زیر را تکمیل کنید.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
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
              name="phoneNumber"
              placeholder="شماره همراه خود را وارد کنید"
              value={fields.phoneNumber}
              onChange={handleChange}
              required
              className="w-full bg-background border border-border rounded-lg px-4 py-3 text-sm text-text placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
              dir="ltr"
              style={{ textAlign: "left" }}
            />
          </div>

          <div className="flex justify-end -mt-2">
            <button
              type="button"
              onClick={resendCode}
              disabled={loading || resendTime > 0 || !fields.phoneNumber}
              className="text-sm font-medium text-primary hover:text-primary-hover transition-colors disabled:opacity-50 disabled:cursor-not-allowed bg-transparent border-none outline-none"
            >
              {resendTime > 0
                ? `ارسال مجدد کد (${formatTime()})`
                : "دریافت کد تأیید"}
            </button>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="code" className="text-sm font-medium text-text">
              کد تأیید
            </label>
            <input
              id="code"
              type="text"
              name="code"
              placeholder="کد ارسال شده را وارد کنید"
              value={fields.code}
              onChange={handleChange}
              required
              className="w-full bg-background border border-border rounded-lg px-4 py-3 text-lg font-bold tracking-widest text-text placeholder:text-sm placeholder:font-normal placeholder:tracking-normal placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
              dir="ltr"
              style={{ textAlign: "center" }}
            />
          </div>

          <div className="flex flex-col gap-2">
            <label
              htmlFor="newPassword"
              className="text-sm font-medium text-text"
            >
              رمز عبور جدید
            </label>
            <input
              id="newPassword"
              type="password"
              name="newPassword"
              placeholder="رمز عبور جدید"
              value={fields.newPassword}
              onChange={handleChange}
              required
              className="w-full bg-background border border-border rounded-lg px-4 py-3 text-sm text-text placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label
              htmlFor="confirmPassword"
              className="text-sm font-medium text-text"
            >
              تکرار رمز عبور
            </label>
            <input
              id="confirmPassword"
              type="password"
              name="confirmPassword"
              placeholder="تکرار رمز عبور جدید"
              value={fields.confirmPassword}
              onChange={handleChange}
              required
              className="w-full bg-background border border-border rounded-lg px-4 py-3 text-sm text-text placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-primary hover:bg-primary-hover text-white py-3 rounded-lg font-medium transition-all disabled:opacity-70 disabled:cursor-not-allowed mt-2 shadow-md shadow-primary/10"
          >
            {loading ? "لطفاً صبر کنید..." : "تغییر رمز عبور"}
          </button>
        </form>
      </div>
    </div>
  );
}
