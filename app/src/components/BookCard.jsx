import { Link } from "react-router-dom";
import { Star, Clock } from "lucide-react";
import { useApp } from "../context/AppContext";

export default function BookCard({ book }) {
  const { language } = useApp();

  return (
    <Link
      to={`/book/${book.id}`}
      className="group block no-underline text-inherit"
    >
      <div className="bg-bg-card border-2 border-border-color shadow-md rounded-lg overflow-hidden flex flex-col transition-all duration-150 cursor-pointer relative hover:-translate-x-1 hover:-translate-y-1 hover:shadow-lg hover:shadow-shadow-color">
        <div
          className="h-[180px] bg-bg-input relative flex items-center justify-center border-b-2 border-border-color transition-colors duration-150 group-hover:bg-bg-card-hover"
          style={{ viewTransitionName: `book-cover-${book.id}` }}
        >
          <span className="absolute top-4 left-4 bg-accent-quaternary border-2 border-border-color text-white light:text-text-primary font-bold shadow-[2px_2px_0px_0px_var(--shadow-color)] rounded px-3 py-1 text-xs uppercase">
            {book.genre}
          </span>
          <span className="absolute bottom-4 right-4 bg-accent-tertiary border-2 border-border-color text-white light:text-text-primary font-bold shadow-[2px_2px_0px_0px_var(--shadow-color)] rounded px-2.5 py-0.5 text-[0.85rem] font-heading">
            {book.price.toFixed(2)} €
          </span>
          <span className="font-heading text-5xl font-extrabold opacity-15 text-text-primary select-none">
            {book.title.charAt(0)}
          </span>
        </div>

        <div className="p-6 flex flex-col flex-grow gap-3">
          <h3
            className="font-heading text-[1.15rem] font-bold text-text-primary leading-snug line-clamp-2 h-12"
            style={{ viewTransitionName: `book-title-${book.id}` }}
          >
            {book.title}
          </h3>
          <span
            className="text-[0.9rem] text-text-secondary -mt-1"
            style={{ viewTransitionName: `book-author-${book.id}` }}
          >
            {language === "de" ? `von ${book.author}` : `by ${book.author}`}
          </span>

          <div className="mt-auto flex justify-between items-center pt-4 border-t border-border-color">
            <div className="flex items-center gap-1.5 text-[0.9rem] text-text-primary">
              <Star
                size={14}
                fill="currentColor"
                style={{ color: "var(--rating-color)", fill: "currentColor" }}
              />
              <span>
                {book.averageRating > 0 ? book.averageRating.toFixed(1) : "0.0"}
              </span>
              <span className="text-text-muted text-[0.8rem]">
                ({book.ratingCount || 0})
              </span>
            </div>
            <span className="bg-bg-input border border-border-color px-2 py-0.5 rounded text-[0.75rem] text-text-secondary font-semibold">
              <span>
                {book.pagecount} {language === "de" ? "S." : "p."}
              </span>
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
