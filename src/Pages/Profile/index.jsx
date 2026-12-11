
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

  // Update user information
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

  // Change password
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
    <div dir="rtl">
      <h2>پروفایل کاربری</h2>

      {/* Update user information */}
      <form onSubmit={handleUpdate}>
        <h3>اطلاعات شخصی</h3>

        <div>
          <label>نام و نام خانوادگی</label>
          <input
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="نام و نام خانوادگی"
            required
          />
        </div>

        <button type="submit" disabled={loading}>
          {loading ? "در حال بروزرسانی..." : "ذخیره تغییرات"}
        </button>
      </form>

      {/* Change password */}
      <form onSubmit={handlePassword}>
        <h3>تغییر رمز عبور</h3>

        <div>
          <label>رمز عبور فعلی</label>
          <input
            type="password"
            value={oldPassword}
            onChange={(e) => setOldPassword(e.target.value)}
            placeholder="رمز عبور فعلی"
            required
          />
        </div>

        <div>
          <label>رمز عبور جدید</label>
          <input
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="رمز عبور جدید"
            required
          />
        </div>

        <button type="submit" disabled={loading}>
          {loading ? "در حال تغییر رمز..." : "تغییر رمز عبور"}
        </button>
      </form>
    </div>
  );
}
