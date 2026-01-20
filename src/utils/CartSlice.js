import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [],
  subtotal: 0,
  tax: 0,
  deliveryCost: 0,
  totalAmount: 0,
};

const recalculateBill = (state) => {
  state.subtotal = state.items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  state.tax = state.subtotal * 0.05;
  state.deliveryCost = state.items.length > 0 ? 40 : 0;
  state.totalAmount = state.subtotal + state.tax + state.deliveryCost;
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addItem: (state, action) => {
      const { id, name, price } = action.payload;

      const existingItem = state.items.find((item) => item.id === id);

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.items.push({
          id,
          name,
          price,
          quantity: 1,
        });
      }

      recalculateBill(state);
      console.log(state.items.name);
      console.log(state.items.subtotal);
    },

    removeItem: (state, action) => {
      const {id} = action.payload;

      state.items = state.items.filter((item) => item.id !== id);
      recalculateBill(state);
      console.log(state.items.name);
      console.log(state.items.subtotal);
    },

    increaseItem: (state, action) => {
      const {id} = action.payload;

      const item = state.items.find((item) => item.id === id);
      if (item) {
        item.quantity += 1;
      }

      recalculateBill(state);
      console.log(state.items.name);
      console.log(state.items.subtotal);
    },

    decreaseItem: (state, action) => {
      const {id} = action.payload;

      const item = state.items.find((item) => item.id === id);
      if (item) {
        item.quantity -= 1;
        if (item.quantity === 0) {
          state.items = state.items.filter((i) => i.id !== id);
        }
      }

      recalculateBill(state);
      console.log(state.items.name);
      console.log(state.items.subtotal);
    },
  },
});

export const { addItem, removeItem, increaseItem, decreaseItem } =
  cartSlice.actions;

export default cartSlice.reducer;
