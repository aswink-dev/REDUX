import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./counterReducer";
import themeReducer from "./themeReducer";

export const store = configureStore({
  reducer: {
    counter: counterReducer,
    theme: themeReducer,
  },
});
