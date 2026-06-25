import { createSlice } from "@reduxjs/toolkit";

const initialReviews = [
  {
    id: 1,
    bookId: 1,
    rating: 5,
    comment:
      "A rich and immersive science fiction world with strong political themes.",
    creationTime: "2026-05-10T14:32:00Z",
    username: "sarah_read",
  },
  {
    id: 2,
    bookId: 1,
    rating: 4,
    comment:
      "The world-building is impressive, although some parts are quite dense.",
    creationTime: "2026-05-15T09:12:00Z",
    username: "john_doe",
  },
  {
    id: 3,
    bookId: 1,
    rating: 5,
    comment:
      "I liked the atmosphere and the complex relationship between power and survival.",
    creationTime: "2026-06-01T18:22:00Z",
    username: "admin_mike",
  },
  {
    id: 4,
    bookId: 2,
    rating: 5,
    comment:
      "A charming fantasy adventure with a cozy journey and memorable characters.",
    creationTime: "2026-06-05T10:15:00Z",
    username: "sarah_read",
  },
  {
    id: 5,
    bookId: 3,
    rating: 4,
    comment:
      "A powerful memoir about education, family, and finding your own path.",
    creationTime: "2026-06-12T19:45:00Z",
    username: "john_doe",
  },
];

const reviewSlice = createSlice({
  name: "reviews",
  initialState: {
    allReviews: initialReviews,
    currentBookReviews: [],
    myReviews: [],
    fetchStatus: "idle",
    submitStatus: "idle",
    error: null,
  },
  reducers: {
    loadReviewsForBook: (state, action) => {
      const bookId = Number(action.payload);
      state.currentBookReviews = state.allReviews.filter(
        (review) => review.bookId === bookId,
      );
      state.fetchStatus = "succeeded";
      state.error = null;
    },
    addReview: (state, action) => {
      const newReview = {
        id: Date.now(),
        creationTime: new Date().toISOString(),
        ...action.payload,
      };

      state.allReviews.push(newReview);
      state.currentBookReviews.push(newReview);
      state.submitStatus = "succeeded";
      state.error = null;
    },
    loadMyReviews: (state, action) => {
      const username = action.payload;
      state.myReviews = state.allReviews.filter(
        (review) => review.username === username,
      );
    },
    deleteReview: (state, action) => {
      const reviewId = action.payload;
      state.allReviews = state.allReviews.filter(
        (review) => review.id !== reviewId,
      );
      state.currentBookReviews = state.currentBookReviews.filter(
        (review) => review.id !== reviewId,
      );
      state.myReviews = state.myReviews.filter(
        (review) => review.id !== reviewId,
      );
      state.error = null;
    },
  },
});

export const { loadReviewsForBook, addReview, loadMyReviews, deleteReview } =
  reviewSlice.actions;

export const selectCurrentBookReviews = (state) => state.reviews.currentBookReviews;
export const selectMyReviews = (state) => state.reviews.myReviews;
export const selectReviewSubmitStatus = (state) => state.reviews.submitStatus;

export default reviewSlice.reducer;
