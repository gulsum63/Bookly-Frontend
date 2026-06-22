import { createSlice } from "@reduxjs/toolkit";
import { initialBooks } from "../../data/mockData";

const bookSlice = createSlice({
  name: "books",
  initialState: {
    items: initialBooks,
    filters: {
      searchQuery: "",
      genres: [],
      languages: [],
      priceRange: [0, 100],
      minRating: 0,
      sortBy: "rating",
    },
    status: "idle",
    error: null,
  },
  reducers: {
    setSearchQuery: () => {},
    toggleGenre: () => {},
    toggleLanguage: () => {},
    setPriceRange: () => {},
    setMinRating: () => {},
    setSortBy: () => {},
    clearFilters: () => {},
    addBook: () => {},
  },
});

export const {
  setSearchQuery,
  toggleGenre,
  toggleLanguage,
  setPriceRange,
  setMinRating,
  setSortBy,
  clearFilters,
  addBook,
} = bookSlice.actions;

export const selectAllBooks = (state) => state.books.items;
export const selectFilteredBooks = (state) => state.books.items;
export const selectFilters = (state) => state.books.filters;
export const selectBooksStatus = (state) => state.books.status;

export default bookSlice.reducer;
