import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  token: null,
  user: null,
};
const authSlices = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login: (state, action) => {
      state.token = action.payload.token;
      state.user = action.payload.user;
    },
    logout: (state) => {
      ((state.token = null), (state.user = null));
    },
    update: (state, action) => {
      state.user = state.action.payload;
    },
  },
});

export const { login, logout, update } = authSlices.actions;

export default authSlices.reducer;
