import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { update } from "../../Store/Slices/authSlices";
import notify from "../../Utils/notify";

export default function Profile() {
  const { token, user } = useSelector((state) => state.auth);

  const [fullName, setFullName] = useState(user?.fullName || "");
  const [newPassword, setNewPassword] = useState("");
  const [oldPassword, setOldPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const dispatch = useDispatch();

  const handleUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const updateUser = await fetch(
        `${import.meta.env.VITE_BASE_URL}users/${user._id}`,
        {
          method: "PATCH",
          headers: {
            "Content-type": "application/json",
            authorization: `bearer ${token}`,
          },
          body: JSON.stringify({ fullName }),
        },
      );

      const userData = await updateUser.json();

      if (userData.success) {
        dispatch(update(userData.data));
      }

      notify(userData.success ? "success" : "error", userData.message);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handlePassword = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const forPass = await fetch(
        `${import.meta.env.VITE_BASE_URL}users/change-password`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            authorization: `bearer ${token}`,
          },
          body: JSON.stringify({ newPassword, oldPassword }),
        },
      );

      const result = await forPass.json();

      notify(result.success ? "success" : "error", result.message);

      if (result.success) {
        setNewPassword("");
        setOldPassword("");
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div dir="rtl" className="w-full max-w-5xl mx-auto px-4 py-8 sm:py-12 min-h-screen font-sans overflow-hidden">
      
      <div className="flex items-center justify-between mb-8 border-s-4 border-primary ps-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-text">پروفایل کاربری</h2>
          <p className="text-sm text-text-muted mt-1">مدیریت اطلاعات شخصی و امنیت حساب</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        
        <form 
          onSubmit={handleUpdate} 
          className="bg-surface border border-border rounded-2xl p-6 sm:p-8 shadow-sm flex flex-col gap-5"
        >
          <h3 className="text-lg sm:text-xl font-bold text-text mb-2 border-b border-border pb-3">
            اطلاعات شخصی
          </h3>

          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-text">نام و نام خانوادگی</label>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="نام و نام خانوادگی خود را وارد کنید"
              required
              className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm text-text placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
            />
          </div>

          <div className="mt-auto pt-4">
            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-primary hover:bg-primary-hover text-white py-3.5 rounded-xl font-medium transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed shadow-md shadow-primary/20 hover:-translate-y-0.5"
            >
              {loading ? "در حال بروزرسانی..." : "ذخیره تغییرات"}
            </button>
          </div>
        </form>

        <form 
          onSubmit={handlePassword} 
          className="bg-surface border border-border rounded-2xl p-6 sm:p-8 shadow-sm flex flex-col gap-5"
        >
          <h3 className="text-lg sm:text-xl font-bold text-text mb-2 border-b border-border pb-3">
            تغییر رمز عبور
          </h3>

          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-text">رمز عبور فعلی</label>
            <input
              type="password"
              value={oldPassword}
              onChange={(e) => setOldPassword(e.target.value)}
              placeholder="رمز عبور فعلی خود را وارد کنید"
              required
              className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm text-text placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
              dir="ltr"
              style={{ textAlign: 'left' }}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-text">رمز عبور جدید</label>
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="رمز عبور جدید خود را وارد کنید"
              required
              className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm text-text placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
              dir="ltr"
              style={{ textAlign: 'left' }}
            />
          </div>

          <div className="mt-auto pt-4">
            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-primary hover:bg-primary-hover text-white py-3.5 rounded-xl font-medium transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed shadow-md shadow-primary/20 hover:-translate-y-0.5"
            >
              {loading ? "در حال تغییر رمز..." : "تغییر رمز عبور"}
            </button>
          </div>
        </form>

      </div>
    </div>
  );
}