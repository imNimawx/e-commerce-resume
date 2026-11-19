
import React, { useState, useEffect } from "react";
import notify from "../../../Utils/notify";
// مسیر useFormFields را مطابق محل تعریف این هوک در پروژه‌ات وارد کن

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
        }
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
        }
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
    <form onSubmit={handleSubmit}>
      <h1>فراموشی رمز عبور</h1>

      <div>
        <label htmlFor="phoneNumber">شماره همراه</label>
        <input
          id="phoneNumber"
          type="text"
          name="phoneNumber"
          placeholder="شماره همراه خود را وارد کنید"
          value={fields.phoneNumber}
          onChange={handleChange}
          required
        />
      </div>

      <div>
        <button
          type="button"
          onClick={resendCode}
          disabled={loading || resendTime > 0 || !fields.phoneNumber}
        >
          {resendTime > 0
            ? `ارسال مجدد کد (${formatTime()})`
            : "دریافت کد تأیید"}
        </button>
      </div>

      <div>
        <label htmlFor="code">کد تأیید</label>
        <input
          id="code"
          type="text"
          name="code"
          placeholder="کد ارسال شده را وارد کنید"
          value={fields.code}
          onChange={handleChange}
          required
        />
      </div>

      <div>
        <label htmlFor="newPassword">رمز عبور جدید</label>
        <input
          id="newPassword"
          type="password"
          name="newPassword"
          placeholder="رمز عبور جدید"
          value={fields.newPassword}
          onChange={handleChange}
          required
        />
      </div>

      <div>
        <label htmlFor="confirmPassword">تکرار رمز عبور</label>
        <input
          id="confirmPassword"
          type="password"
          name="confirmPassword"
          placeholder="تکرار رمز عبور جدید"
          value={fields.confirmPassword}
          onChange={handleChange}
          required
        />
      </div>

      <button type="submit" disabled={loading}>
        {loading ? "لطفاً صبر کنید..." : "تغییر رمز عبور"}
      </button>

      <button
        type="button"
        onClick={() => changePage("first")}
      >
        بازگشت
      </button>
    </form>
  );
}
