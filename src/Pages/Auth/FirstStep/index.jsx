import React, { useState } from "react";
import notify from "../../../Utils/notify";

export default function FirstStep({
  changePage,
  changePhoneNumber,
  phoneNumber,
}) {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const data = await fetch(`${import.meta.env.VITE_BASE_URL}auth`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phoneNumber }),
      });

      const result = await data.json();

      if (!data.ok || !result.success) {
        notify("error", result.message);
      } else {
        notify("success", "successfully");
        changePage(
          result?.data?.passwordExist ? "password" : "otp"
        );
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
      <input
        type="text"
        placeholder="شماره همراه خود را وارد کنید"
        value={phoneNumber}
        onChange={(e) => changePhoneNumber(e.target.value)}
      />

      <button type="submit" disabled={loading}>
        {loading ? "لطفاً صبر کنید..." : "تایید"}
      </button>

      <button type="button" onClick={() => changePage("forget")}>
        فراموشی رمز
      </button>
    </form>
  );
}