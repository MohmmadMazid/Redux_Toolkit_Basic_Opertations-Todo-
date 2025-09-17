import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  counter: 0,
};

const counterSlice = createSlice({
  name: "counter",
  initialState,
  reducers: {
    increment: (state) => {
      state.counter = state.counter + 1;
    },
    decrement: (state) => {
      state.counter = state.counter - 1;
    },
    incrementByAmountByMultiply: (state, action) => {
      state.counter = state.counter * action.payload;
    },
  },
});

export const { increment, decrement, incrementByAmountByMultiply } =
  counterSlice.actions;
export default counterSlice.reducer;
