import { createSlice } from "@reduxjs/toolkit";
import { initialBooks } from "../../data/mockData";

const bookSlice = createSlice({
  name: "books",
  initialState: {
    items: initialBooks,
    filters: {
      searchQuery: "",
      genres: [],
      authors: [],
      languages: [],
      priceRange: [0, 100],
      minRating: 0,
      maxRating: 5,
      sortBy: "rating",
    },
    status: "idle",
    error: null,
  },
  reducers: {
    setSearchQuery: (state, action) => { state.filters.searchQuery = action.payload; },
    toggleGenre: (state, action) => {
      const genre = action.payload;
      const idx = state.filters.genres.indexOf(genre);
      if (idx === -1) state.filters.genres.push(genre);
      else state.filters.genres.splice(idx, 1);
    },
    toggleAuthor: (state, action) => {
      const author = action.payload;
      const idx = state.filters.authors.indexOf(author);
      if (idx === -1) state.filters.authors.push(author);
      else state.filters.authors.splice(idx, 1);
    },
    toggleLanguage: (state, action) => {
      const language = action.payload;
      const idx = state.filters.languages.indexOf(language);
      if (idx === -1) state.filters.languages.push(language);
      else state.filters.languages.splice(idx, 1);
    },
    setPriceRange: (state, action) => { state.filters.priceRange = action.payload; },
    setMinRating: (state, action) => { state.filters.minRating = action.payload; },
    setMaxRating: (state, action) => { state.filters.maxRating = action.payload; },
    setSortBy: (state, action) => { state.filters.sortBy = action.payload; },
    clearFilters: (state) => {
      state.filters = {
        searchQuery: "",
        genres: [],
        authors: [],
        languages: [],
        priceRange: [0, 100],
        minRating: 0,
        maxRating: 5,
        sortBy: "rating",
      };
    },
    setAllFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    addBook: (state, action) => {
      const newBook = { ...action.payload, id: Date.now() };
      state.items.push(newBook);
    },
    deleteBook: (state, action) => {
      const bookId = action.payload;
      state.items = state.items.filter((book) => book.id !== bookId);
    },
    // NEU: Buch aktualisieren
    updateBook: (state, action) => {
      const index = state.items.findIndex((book) => book.id === action.payload.id);
      if (index !== -1) {
        state.items[index] = { ...state.items[index], ...action.payload };
      }
    },
  },
});

export const {
  setSearchQuery,
  toggleGenre,
  toggleAuthor,
  toggleLanguage,
  setPriceRange,
  setMinRating,
  setMaxRating,
  setSortBy,
  clearFilters,
  setAllFilters,
  addBook,
  deleteBook,
  updateBook,
} = bookSlice.actions;

export const selectAllBooks = (state) => state.books.items;
export const selectFilteredBooks = (state) => {
  let result = [...state.books.items];
  const f = state.books.filters;

  if (f.searchQuery) {
    const q = f.searchQuery.toLowerCase();
    result = result.filter(
      (b) => b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q)
    );
  }

  if (f.genres.length > 0) {
    result = result.filter((b) => f.genres.includes(b.genre));
  }

  if (f.authors.length > 0) {
    result = result.filter((b) => f.authors.includes(b.author));
  }

  if (f.languages.length > 0) {
    result = result.filter((b) => f.languages.includes(b.language));
  }

  result = result.filter((b) => b.price >= f.priceRange[0] && b.price <= f.priceRange[1]);

  result = result.filter((b) =>
    b.ratingCount === 0 || (b.averageRating >= f.minRating && b.averageRating <= f.maxRating)
  );

  switch (f.sortBy) {
    case "rating":
      result.sort((a, b) => b.averageRating - a.averageRating);
      break;
    case "reviews":
      result.sort((a, b) => b.ratingCount - a.ratingCount);
      break;
    case "title":
      result.sort((a, b) => a.title.localeCompare(b.title));
      break;
    case "price-low":
      result.sort((a, b) => a.price - b.price);
      break;
    case "price-high":
      result.sort((a, b) => b.price - a.price);
      break;
    default:
      break;
  }

  return result;
};
export const selectFilters = (state) => state.books.filters;
export const selectBooksStatus = (state) => state.books.status;

export default bookSlice.reducer;
