import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch("https://fakestoreapi.com/products");
      if (!response.ok) throw new Error("Failed to fetch products");
      return await response.json();
    } catch (err) {
      return rejectWithValue(err.message || "Unknown error");
    }
  }
);

const initialState = {
  originalItems: [],
  items: [],
  loading: false,
  error: null,
  sortOrder: null,
  sortPrice: null,
  searchTerm: "",
  minPrice: 0,
  maxPrice: Infinity,
};

const applyFilters = (state) => {
  state.items = state.originalItems.filter((item) => {
    const matchesSearch = item.title
      .toLowerCase()
      .includes(state.searchTerm.toLowerCase());
    const matchesPrice =
      item.price >= state.minPrice && item.price <= state.maxPrice;
    return matchesSearch && matchesPrice;
  });

  if (state.sortOrder === "lowToHigh") {
    state.items.sort((a, b) => a.price - b.price);
  } else if (state.sortOrder === "highToLow") {
    state.items.sort((a, b) => b.price - a.price);
  }
};

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    filterBySearch: (state, action) => {
      state.searchTerm = action.payload;
      applyFilters(state);
    },
    filterByPriceRange: (state, action) => {
      state.minPrice = action.payload.min ?? 0;
      state.maxPrice = action.payload.max ?? Infinity;
      applyFilters(state);
    },
    sortLowToHigh: (state) => {
      state.sortOrder = "lowToHigh";
      applyFilters(state);
    },
    sortHighToLow: (state) => {
      state.sortOrder = "highToLow";
      applyFilters(state);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.originalItems = action.payload;
        applyFilters(state); // apply filters immediately after fetching
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error.message;
      });
  },
});

export const {
  sortLowToHigh,
  sortHighToLow,
  filterByPriceRange,
  filterBySearch,
} = productsSlice.actions;

export const selectProducts = (state) => state.products.items;
export const selectLoading = (state) => state.products.loading;
export const selectError = (state) => state.products.error;

export default productsSlice.reducer;
