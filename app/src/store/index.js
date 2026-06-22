import { configureStore } from "@reduxjs/toolkit";
import bookReducer from "./slices/bookSlice";
import reviewReducer from "./slices/reviewSlice";
import authReducer from "./slices/authSlice";

const store = configureStore({
  reducer: {
    books: bookReducer,
    reviews: reviewReducer,
    auth: authReducer,
  },
});

export default store;
