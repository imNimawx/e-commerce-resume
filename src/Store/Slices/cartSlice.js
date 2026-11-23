import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [],
  totalPrice: 0,
  totalPriceAfteDiscount: 0,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addItme: (state, action) => {
      let add = false;

      state.totalPrice += action.payload.totalPrice;
      state.totalPriceAfteDiscount += action.payload.totalPriceAfteDiscount;

      state.items = state.items.map((item) => {
        if (item._id === action.payload._id) {
          item.cartQuantity++;
          add = true;
        }

        return item;
      });

      if (!add) {
        state.items.push({ ...action.payload, cartQuantity: 1 });
      }
    },

    removeItem: (state, action) => {
      state.items = state.items.filter((item) => {
        if (item._id === action.payload) {
          item.cartQuantity--;

          state.totalPrice -= item.totalPrice;
          state.totalPriceAfteDiscount -= item.totalPriceAfteDiscount;
        }

        if (item.cartQuantity === 0) {
          return false;
        }

        return true;
      });
    },

    clearCart: (state) => {
      state.items = [];
      state.totalPrice = 0;
      state.totalPriceAfteDiscount = 0;
    },
  },
});

export const { addItme, removeItem, clearCart } = cartSlice.actions;

export default cartSlice.reducer;
