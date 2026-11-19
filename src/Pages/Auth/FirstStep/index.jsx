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
    } 
      setLoading(false);
    
  };

  return (
    <div 
      dir="rtl" 
      className="min-h-screen flex items-center justify-center bg-background p-4 sm:p-8 font-sans"
    >
      <div className="w-full max-w-[440px] bg-surface rounded-card shadow-xl border border-border p-6 sm:p-8">
        
        <div className="text-center mb-8">
          <p className="text-primary text-xs font-bold tracking-widest uppercase mb-2">
            خوش امدید
          </p>
          <h1 className="text-3xl font-bold text-text mb-2">ورود</h1>
          <p className="text-sm text-text-muted">
            برای دسترسی، اطلاعات خود را وارد کنید.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-text">
              شماره همراه
            </label>
            <input

              type="text"
            required
              placeholder="شماره همراه خود را وارد کنید"
              value={phoneNumber}
              onChange={(e) => changePhoneNumber(e.target.value)}
              className="w-full bg-background border border-border rounded-lg px-4 py-3 text-sm text-text placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
              dir="ltr"
              style={{ textAlign: 'left' }}
            />
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-primary hover:bg-primary-hover text-white py-3 rounded-lg font-medium transition-all disabled:opacity-70 disabled:cursor-not-allowed mt-2"
          >
            {loading ? "لطفاً صبر کنید..." : "تایید"}
          </button>

          
        </form>
      </div>
    </div>
  );
}