import { configureStore } from "@reduxjs/toolkit";

import counteSlice from "../features/counterSlice";

export const store = configureStore({
  reducer: {
    counter: counteSlice,
  },
});
