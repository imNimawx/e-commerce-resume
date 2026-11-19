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
  const resendCode = async (e) => {
    e.preventDefault();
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
    <form onSubmit={handleOtp}>
      <div>
        <span onClick={() => changePage("first")}>برگشت</span>

        <div>
          <label htmlFor="phoneNumber">شماره همراه</label>
          <input id="phoneNumber" type="text" value={phoneNumber} readOnly />
        </div>

        <div>
          <label htmlFor="code">رمز عبور موقت</label>
          <input
            id="code"
            type="text"
            placeholder="کد ارسال شده را وارد کنید"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            required
          />
        </div>

        <button type="submit" disabled={loding}>
          {loding ? "لطفاً صبر کنید..." : "تایید"}
        </button>

        <button
          type="button"
          onClick={resendCode}
          disabled={loding || resendTime > 0}
        >
          {resendTime > 0
            ? `ارسال دوباره کد (${formatTime()})`
            : "ارسال دوباره"}
        </button>
      </div>
    </form>
  );
}
