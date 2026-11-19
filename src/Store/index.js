import auth from "./Slices/authSlices.js";
const { configureStore } = require("@reduxjs/toolkit");

const store = configureStore({
  reducer: {
    auth,
  },
});

export default store;
