import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useApp } from "../context/AppContext";
import { translations } from "../data/translations";
import { deleteBook } from "../store/slices/bookSlice";
import {
  addReview,
  deleteReview,
  loadReviewsForBook,
  selectCurrentBookReviews,
} from "../store/slices/reviewSlice";
import {
  selectCurrentUser,
  selectIsLoggedIn,
  selectIsAdmin,
} from "../store/slices/authSlice";
import { ArrowLeft, Star, AlertCircle, Edit3, Trash2 } from "lucide-react";
import ConfirmDeleteModal from "../components/ConfirmDeleteModal";

export default function BookDetailsView() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { books, language } = useApp();
  const t = translations[language];

  const reviews = useSelector(selectCurrentBookReviews);
  const isLoggedIn = useSelector(selectIsLoggedIn);
  const currentUser = useSelector(selectCurrentUser);

  const book = books.find((b) => b.id === Number(id));

  const [ratingInput, setRatingInput] = useState(5);
  const [commentInput, setCommentInput] = useState("");
  const [reviewToDelete, setReviewToDelete] = useState(null);
  const [isDeleteBookModalOpen, setIsDeleteBookModalOpen] = useState(false);

  useEffect(() => {
    dispatch(loadReviewsForBook(Number(id)));
  }, [dispatch, id]);

  const isAdmin = useSelector(selectIsAdmin);

  if (!book) {
    return (
      <div className="flex flex-col items-center justify-center p-12 text-center bg-bg-card border-2 border-border-color rounded shadow-md max-w-lg mx-auto mt-10">
        <div className="w-16 h-16 rounded bg-accent-glow flex items-center justify-center text-accent-secondary border-2 border-border-color mb-4 shadow-[2px_2px_0px_0px_var(--shadow-color)]">
          <AlertCircle size={32} />
        </div>
        <h3 className="font-heading text-xl font-bold text-text-primary mb-2">
          {t.bookNotFound}
        </h3>
        <p className="text-sm text-text-secondary mb-6">{t.bookNotFoundDesc}</p>
        <Link
          to="/"
          className="bg-bg-card border-2 border-border-color text-text-primary shadow-sm rounded-sm px-4 py-2 font-bold inline-flex items-center gap-2 cursor-pointer transition-all duration-100 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-md hover:shadow-shadow-color no-underline"
        >
          <ArrowLeft size={16} />
          <span>{t.backToCatalog}</span>
        </Link>
      </div>
    );
  }

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!commentInput.trim() || !isLoggedIn || !currentUser) return;

    dispatch(
      addReview({
        bookId: book.id,
        username: currentUser.username,
        rating: ratingInput,
        comment: commentInput,
      }),
    );

    setCommentInput("");
    setRatingInput(5);
  };

  const handleConfirmDeleteReview = () => {
    if (!reviewToDelete) return;

    dispatch(deleteReview(reviewToDelete.id));
    setReviewToDelete(null);
  };

  const handleConfirmDeleteBook = () => {
    dispatch(deleteBook(book.id));
    setIsDeleteBookModalOpen(false);
    navigate("/");
  };

  return (
    <div className="flex flex-col w-full">
      <div className="flex justify-between items-center mb-6">
        <Link
          to="/"
          className="border-2 border-border-color shadow-sm rounded-sm bg-bg-card px-4 py-1.5 inline-flex items-center gap-2 cursor-pointer transition-all duration-100 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-md hover:shadow-shadow-color text-text-primary no-underline font-bold text-sm"
        >
          <ArrowLeft size={16} />
          <span>{t.backToCatalog}</span>
        </Link>

        {isAdmin && (
          <div className="flex items-center gap-3">
            <button
              className="border-2 border-border-color shadow-[2px_2px_0px_0px_var(--shadow-color)] rounded-sm bg-bg-input hover:bg-bg-sidebar px-4 py-1.5 inline-flex items-center gap-2 cursor-pointer transition-all duration-100 hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 text-text-primary font-bold text-sm"
              onClick={() => {}}
            >
              <Edit3 size={16} />
              <span>{t.modifyBook}</span>
            </button>
            <button
              className="border-2 border-danger-color shadow-[2px_2px_0px_0px_var(--danger-color)] rounded-sm bg-danger-color text-white px-4 py-1.5 inline-flex items-center gap-2 cursor-pointer transition-all duration-100 hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 font-bold text-sm"
              onClick={() => setIsDeleteBookModalOpen(true)}
            >
              <Trash2 size={16} />
              <span className="hidden sm:inline">Delete</span>
            </button>
          </div>
        )}
      </div>

      <div className="grid grid-cols-[320px_1fr] max-lg:grid-cols-1 gap-10 mt-4">
        <div className="flex flex-col items-center gap-6">
          <div
            className="w-full max-w-[320px] aspect-3/4 bg-bg-input border-2 border-border-color shadow-lg shadow-shadow-color rounded-lg overflow-hidden relative flex items-center justify-center"
            style={{ viewTransitionName: `book-cover-${book.id}` }}
          >
            <span className="absolute top-4 left-4 bg-accent-secondary border-2 border-border-color text-white light:text-text-primary font-bold shadow-[2px_2px_0px_0px_var(--shadow-color)] rounded px-3 py-1 text-xs uppercase">
              {book.genre}
            </span>
            <span className="absolute bottom-4 right-4 bg-accent-tertiary border-2 border-border-color text-white light:text-text-primary font-bold shadow-[2px_2px_0px_0px_var(--shadow-color)] rounded px-3 py-1 text-base font-heading">
              {book.price.toFixed(2)} €
            </span>
            <span className="font-heading text-8xl font-extrabold opacity-15 text-text-primary select-none">
              {book.title.charAt(0)}
            </span>
          </div>

          <div className="bg-bg-card border-2 border-border-color rounded-lg shadow-sm p-4 grid grid-cols-2 gap-4 w-full">
            <div>
              <span className="block text-xs font-bold text-text-muted uppercase mb-1">{t.metaIsbn}</span>
              <span className="block text-sm font-semibold text-text-primary">{book.isbn}</span>
            </div>
            <div>
              <span className="block text-xs font-bold text-text-muted uppercase mb-1">{t.metaPrice}</span>
              <span className="block text-sm font-semibold text-success-color">{book.price.toFixed(2)} €</span>
            </div>
            <div>
              <span className="block text-xs font-bold text-text-muted uppercase mb-1">{t.metaPublisher}</span>
              <span className="block text-sm font-semibold text-text-primary">{book.publisher || "N/A"}</span>
            </div>
            <div>
              <span className="block text-xs font-bold text-text-muted uppercase mb-1">{t.metaPublishDate}</span>
              <span className="block text-sm font-semibold text-text-primary">{book.publishingDate || "N/A"}</span>
            </div>
            <div>
              <span className="block text-xs font-bold text-text-muted uppercase mb-1">{t.metaLanguage}</span>
              <span className="block text-sm font-semibold text-text-primary">{book.language || "English"}</span>
            </div>
            <div>
              <span className="block text-xs font-bold text-text-muted uppercase mb-1">{t.metaLength}</span>
              <span className="block text-sm font-semibold text-text-primary">{book.pagecount} {t.pagesWord}</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <div className="border-b-2 border-border-color pb-4 flex flex-col gap-1">
            <h1
              className="font-heading text-[2.5rem] font-extrabold text-text-primary leading-tight max-sm:text-3xl"
              style={{ viewTransitionName: `book-title-${book.id}` }}
            >
              {book.title}
            </h1>
            <span
              className="text-lg text-text-secondary font-semibold"
              style={{ viewTransitionName: `book-author-${book.id}` }}
            >
              {language === "de" ? `von ${book.author}` : `by ${book.author}`}
            </span>
          </div>

          <div className="border-b-2 border-border-color pb-4 flex flex-col gap-1">
            <span className="block text-xs font-bold text-text-muted uppercase mb-1">{t.synopsis}</span>
            <p className="text-[1.05rem] leading-relaxed text-text-secondary">
              {book.description || t.noDescription}
            </p>
          </div>

          <div className="mt-6 flex flex-col gap-6">
            <div className="flex justify-between items-center border-b-2 border-border-color pb-3">
              <span className="font-heading text-xl font-bold text-text-primary">
                {t.userReviews} ({reviews.length})
              </span>
              <div className="flex items-center gap-1.5 text-[1.1rem] text-text-primary font-bold">
                <Star className="w-5 h-5" fill="currentColor" style={{ color: "var(--rating-color)" }} />
                <span>{book.averageRating > 0 ? book.averageRating.toFixed(1) : "Unrated"}</span>
              </div>
            </div>

            <form
              onSubmit={handleReviewSubmit}
              className="bg-bg-card border-2 border-border-color rounded shadow-md p-6 flex flex-col gap-4"
            >
              <span className="font-heading text-base font-bold text-text-primary">{t.writeReview}</span>

              {!isLoggedIn && (
                <p className="text-sm text-text-secondary">
                  {t.needLoginToReviewDesc}
                </p>
              )}

              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="text-[0.85rem] text-text-secondary font-semibold mr-2">{t.yourRating}</span>
                {[1, 2, 3, 4, 5].map((starNum) => (
                  <button
                    key={starNum}
                    type="button"
                    disabled={!isLoggedIn}
                    className="text-text-muted hover:text-rating-color cursor-pointer bg-none border-none p-1 transition-transform hover:scale-110"
                    onClick={() => setRatingInput(starNum)}
                  >
                    <Star
                      className="w-5 h-5"
                      fill={ratingInput >= starNum ? "currentColor" : "none"}
                      style={{ color: ratingInput >= starNum ? "var(--rating-color)" : "currentColor" }}
                    />
                  </button>
                ))}
              </div>

              <textarea
                className="w-full h-24 p-3 bg-bg-input border-2 border-border-color rounded text-sm text-text-primary outline-none transition-all duration-100 focus:border-accent-primary focus:shadow-[3px_3px_0px_0px_var(--accent-primary)]"
                placeholder={t.reviewPlaceholder}
                value={commentInput}
                onChange={(e) => setCommentInput(e.target.value)}
                disabled={!isLoggedIn}
              />

              <button
                type="submit"
                disabled={!isLoggedIn}
                className="bg-accent-primary text-white light:text-text-primary border-2 border-border-color shadow-sm rounded-sm px-4 py-1.5 text-xs font-bold inline-flex items-center gap-2 cursor-pointer transition-all duration-100 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-md hover:shadow-shadow-color active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0px_0px_var(--shadow-color)] self-end"
              >
                {t.submitReview}
              </button>
            </form>

            <div className="flex flex-col gap-4">
              {reviews.length === 0 && (
                <p className="text-sm text-text-secondary">{t.noReviewsYet}</p>
              )}

              {reviews.map((review) => {
                const canDeleteReview =
                  currentUser &&
                  (currentUser.username === review.username ||
                    currentUser.role === "admin");

                return (
                  <div
                    key={review.id}
                    className="bg-bg-card border-2 border-border-color shadow-md rounded p-6 transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-shadow-color"
                  >
                    <div className="flex justify-between items-start gap-4 mb-3 flex-wrap">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded bg-bg-input border-2 border-border-color flex items-center justify-center font-bold text-text-primary">
                          {review.username.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <span className="font-semibold text-sm block text-text-primary">{review.username}</span>
                          <div className="flex items-center gap-0.5 mt-0.5">
                            {[1, 2, 3, 4, 5].map((num) => (
                              <Star key={num} size={12}
                                fill={num <= review.rating ? "currentColor" : "none"}
                                style={{ color: num <= review.rating ? "var(--rating-color)" : "var(--text-muted)" }}
                              />
                            ))}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-text-muted">
                          {new Date(review.creationTime).toLocaleDateString()}
                        </span>
                        {canDeleteReview && (
                          <button
                            type="button"
                            onClick={() => setReviewToDelete(review)}
                            className="w-8 h-8 rounded bg-bg-input border-2 border-border-color text-text-secondary hover:text-danger-color hover:border-danger-color flex items-center justify-center cursor-pointer transition-all duration-100 hover:-translate-x-0.5 hover:-translate-y-0.5"
                            title={t.delete}
                            aria-label={t.delete}
                          >
                            <Trash2 size={14} />
                          </button>
                        )}
                      </div>
                    </div>
                    <p className="text-[0.95rem] text-text-secondary italic">"{review.comment}"</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <ConfirmDeleteModal
        isOpen={reviewToDelete !== null}
        onClose={() => setReviewToDelete(null)}
        onConfirm={handleConfirmDeleteReview}
        message={t.confirmDeleteReview}
        cancelLabel={t.cancel}
        confirmLabel={t.delete}
      />
      <ConfirmDeleteModal
        isOpen={isDeleteBookModalOpen}
        onClose={() => setIsDeleteBookModalOpen(false)}
        onConfirm={handleConfirmDeleteBook}
        message={t.confirmDeleteBook}
        cancelLabel={t.cancel}
        confirmLabel={t.delete}
      />
    </div>
  );
}
