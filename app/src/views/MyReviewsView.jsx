import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { useDispatch, useSelector } from "react-redux";
import { translations } from "../data/translations";
import { Star, BookOpen, FileText } from "lucide-react";
import { selectMyReviews, loadMyReviews } from "../store/slices/reviewSlice";
import { selectCurrentUser, selectIsLoggedIn } from "../store/slices/authSlice";
import { selectAllBooks } from "../store/slices/bookSlice";

export default function MyReviewsView() {
  const dispatch = useDispatch();
  const { language } = useApp();
  const t = translations[language];

  const currentUser = useSelector(selectCurrentUser);
  const isLoggedIn = useSelector(selectIsLoggedIn);
  const myReviews = useSelector(selectMyReviews);
  const books = useSelector(selectAllBooks);

  useEffect(() => {
    if (currentUser) dispatch(loadMyReviews(currentUser.username));
  }, [dispatch, currentUser]);

  // --- Live stats ---
  const reviewCount = myReviews.length;

  const avgRating =
    reviewCount === 0
      ? 0
      : (myReviews.reduce((sum, r) => sum + r.rating, 0) / reviewCount).toFixed(1);

  const favoriteGenre = (() => {
    const genreCount = {};
    myReviews.forEach((r) => {
      const book = books.find((b) => b.id === r.bookId);
      if (book?.genre) {
        genreCount[book.genre] = (genreCount[book.genre] ?? 0) + 1;
      }
    });
    if (Object.keys(genreCount).length === 0) return "—";
    return Object.entries(genreCount).sort((a, b) => b[1] - a[1])[0][0];
  })();

  // --- Auth gate ---
  if (!isLoggedIn) {
    return (
      <div className="flex flex-col items-center justify-center flex-1 gap-4 text-text-secondary">
        <BookOpen size={48} className="text-text-muted" />
        <p className="text-lg font-semibold">
          {language === "de"
            ? "Bitte anmelden, um deine Rezensionen zu sehen."
            : "Please log in to see your reviews."}
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col w-full">
      <div className="mb-6">
        <h2 className="text-2xl font-black font-heading text-text-primary tracking-tight">
          {t.myReviewsHeader} ({currentUser?.username})
        </h2>
        <p className="text-sm text-text-secondary mt-1">{t.myReviewsSub}</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 max-md:grid-cols-1 gap-6 mb-8">
        <div className="bg-bg-card border-2 border-border-color p-6 rounded shadow-md flex items-center gap-4">
          <div className="w-12 h-12 rounded border-2 border-border-color shadow-[2px_2px_0px_0px_var(--shadow-color)] flex items-center justify-center font-bold text-xl bg-accent-primary/10 text-accent-primary">
            <FileText size={20} />
          </div>
          <div className="flex flex-col">
            <span className="text-2xl font-black text-text-primary font-heading leading-tight">{reviewCount}</span>
            <span className="text-xs text-text-muted font-bold uppercase tracking-wider">{t.statWritten}</span>
          </div>
        </div>

        <div className="bg-bg-card border-2 border-border-color p-6 rounded shadow-md flex items-center gap-4">
          <div className="w-12 h-12 rounded border-2 border-border-color shadow-[2px_2px_0px_0px_var(--shadow-color)] flex items-center justify-center font-bold text-xl bg-rating-color/10 text-rating-color">
            <Star style={{ fill: "var(--rating-color)", color: "var(--rating-color)" }} size={20} />
          </div>
          <div className="flex flex-col">
            <span className="text-2xl font-black text-text-primary font-heading leading-tight">{avgRating} ⭐</span>
            <span className="text-xs text-text-muted font-bold uppercase tracking-wider">{t.statAvgRating}</span>
          </div>
        </div>

        <div className="bg-bg-card border-2 border-border-color p-6 rounded shadow-md flex items-center gap-4">
          <div className="w-12 h-12 rounded border-2 border-border-color shadow-[2px_2px_0px_0px_var(--shadow-color)] flex items-center justify-center font-bold text-xl bg-accent-secondary/10 text-accent-secondary">
            <BookOpen size={20} />
          </div>
          <div className="flex flex-col">
            <span className="text-2xl font-black text-text-primary font-heading leading-tight" title={favoriteGenre}>
              {favoriteGenre}
            </span>
            <span className="text-xs text-text-muted font-bold uppercase tracking-wider">{t.statFavoriteGenre}</span>
          </div>
        </div>
      </div>

      {/* Review list */}
      <div className="flex flex-col gap-5">
        {reviewCount === 0 ? (
          <p className="text-text-muted text-sm">
            {language === "de" ? "Noch keine Rezensionen geschrieben." : "No reviews written yet."}
          </p>
        ) : (
          myReviews.map((review) => {
            const book = books.find((b) => b.id === review.bookId);
            if (!book) return null;
            return (
              <div
                key={review.id}
                className="bg-bg-card border-2 border-border-color shadow-md rounded p-6 transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-shadow-color relative"
              >
                <div className="flex justify-between items-start gap-4 mb-3 flex-wrap">
                  <div>
                    <Link to={`/book/${book.id}`} className="text-base font-bold font-heading text-accent-primary hover:underline no-underline">
                      {book.title}
                    </Link>
                    <span className="text-sm text-text-muted ml-2 font-medium">by {book.author}</span>
                  </div>
                  <span className="text-xs text-text-muted">
                    {new Date(review.creationTime).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex items-center gap-0.5 mb-3">
                  {[1, 2, 3, 4, 5].map((num) => (
                    <Star key={num} size={14}
                      fill={num <= review.rating ? "currentColor" : "none"}
                      style={{ color: num <= review.rating ? "var(--rating-color)" : "var(--text-muted)" }}
                    />
                  ))}
                </div>
                <p className="text-[0.95rem] text-text-secondary italic">"{review.comment}"</p>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}