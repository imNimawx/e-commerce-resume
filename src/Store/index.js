import { configureStore } from "@reduxjs/toolkit";
import auth from "./Slices/authSlices.js";
import cart from "./Slices/cartSlice.js";
const store = configureStore({
  reducer: {
    auth,
    cart,
  },
});

export default store;
