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
      state.items = state.items?.map((item) => {
        if (state._id == action.payload._id) {
          item.cartQuantity++;
          add = true;
        }
        return item;
      });
      if (!add) {
        state.items.push({ ...action.payload, cartQuantity: 1 });
      }
    },
  },
});
