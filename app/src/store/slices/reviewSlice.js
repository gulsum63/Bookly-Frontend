import { createSlice } from "@reduxjs/toolkit";

const reviewSlice = createSlice({
  name: "reviews",
  initialState: {
    allReviews: [],
    currentBookReviews: [],
    myReviews: [],
    fetchStatus: "idle",
    submitStatus: "idle",
    error: null,
  },
  reducers: {
    loadReviewsForBook: () => {},
    addReview: () => {},
    loadMyReviews: () => {},
  },
});

export const { loadReviewsForBook, addReview, loadMyReviews } =
  reviewSlice.actions;

export const selectCurrentBookReviews = (state) => state.reviews.currentBookReviews;
export const selectMyReviews = (state) => state.reviews.myReviews;
export const selectReviewSubmitStatus = (state) => state.reviews.submitStatus;

export default reviewSlice.reducer;
