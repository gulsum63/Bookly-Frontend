import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { translations } from "../data/translations";
import { Star, BookOpen, FileText } from "lucide-react";

export default function MyReviewsView() {
  const { books, language } = useApp();
  const t = translations[language];

  const myReviews = [
    {
      id: 1,
      bookId: 1,
      rating: 5,
      comment: "Ein absolutes Meisterwerk. Sehr zu empfehlen!",
      creationTime: "2026-05-10T14:32:00Z",
    },
    {
      id: 2,
      bookId: 3,
      rating: 5,
      comment: "Eine inspirierende Biografie über Resilienz und Mut.",
      creationTime: "2026-06-03T10:15:00Z",
    },
    {
      id: 3,
      bookId: 5,
      rating: 4,
      comment: "Pflichtlektüre für jeden Softwareentwickler.",
      creationTime: "2026-05-01T12:00:00Z",
    },
  ];

  const ratedBooks = myReviews
    .map((r) => books.find((b) => b.id === r.bookId))
    .filter(Boolean);

  let favoriteGenre = "Science Fiction";

  const getBookForReview = (bookId) => {
    return books.find((b) => b.id === bookId);
  };

  return (
    <div className="flex flex-col w-full">
      <div className="mb-6">
        <h2 className="text-2xl font-black font-heading text-text-primary tracking-tight">
          {t.myReviewsHeader} (sarah_read)
        </h2>
        <p className="text-sm text-text-secondary mt-1">
          {t.myReviewsSub}
        </p>
      </div>

      <div className="grid grid-cols-3 max-md:grid-cols-1 gap-6 mb-8">
        <div className="bg-bg-card border-2 border-border-color p-6 rounded shadow-md flex items-center gap-4">
          <div className="w-12 h-12 rounded border-2 border-border-color shadow-[2px_2px_0px_0px_var(--shadow-color)] flex items-center justify-center font-bold text-xl bg-accent-primary/10 text-accent-primary">
            <FileText size={20} />
          </div>
          <div className="flex flex-col">
            <span className="text-2xl font-black text-text-primary font-heading leading-tight">3</span>
            <span className="text-xs text-text-muted font-bold uppercase tracking-wider">{t.statWritten}</span>
          </div>
        </div>

        <div className="bg-bg-card border-2 border-border-color p-6 rounded shadow-md flex items-center gap-4">
          <div className="w-12 h-12 rounded border-2 border-border-color shadow-[2px_2px_0px_0px_var(--shadow-color)] flex items-center justify-center font-bold text-xl bg-rating-color/10 text-rating-color">
            <Star
              style={{
                fill: "var(--rating-color)",
                color: "var(--rating-color)",
              }}
              size={20}
            />
          </div>
          <div className="flex flex-col">
            <span className="text-2xl font-black text-text-primary font-heading leading-tight">4.7 ⭐</span>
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

      <div className="flex flex-col gap-5">
        {myReviews.map((review) => {
          const book = getBookForReview(review.bookId);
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
                  <span className="text-sm text-text-muted ml-2 font-medium">
                    by {book.author}
                  </span>
                </div>
                <span className="text-xs text-text-muted">
                  {new Date(review.creationTime).toLocaleDateString()}
                </span>
              </div>

              <div className="flex items-center gap-0.5 mb-3">
                {[1, 2, 3, 4, 5].map((num) => (
                  <Star
                    key={num}
                    size={14}
                    fill={num <= review.rating ? "currentColor" : "none"}
                    style={{
                      color:
                        num <= review.rating ? "var(--rating-color)" : "var(--text-muted)",
                    }}
                  />
                ))}
              </div>

              <p className="text-[0.95rem] text-text-secondary italic">
                "{review.comment}"
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
