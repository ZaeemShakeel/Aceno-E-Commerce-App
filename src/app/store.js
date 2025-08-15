import { configureStore } from "@reduxjs/toolkit";
import productsReducer from "../features/productSlice.js"; // Make sure the path is correct

const store = configureStore({
  reducer: {
    products: productsReducer,
  },
});

export default store;
