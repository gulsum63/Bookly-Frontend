import { useState } from "react";
import { useApp } from "../context/AppContext";
import { translations } from "../data/translations";
import BookCard from "../components/BookCard";
import { Plus } from "lucide-react";

export default function ExploreBooksView() {
  const { books, language } = useApp();
  const t = translations[language];

  const [localSortBy, setLocalSortBy] = useState("rating");

  const handleAddBookMock = () => {};

  return (
    <>
      <div className="border-b-2 border-border-color pb-4 mb-6 flex justify-between items-center flex-wrap gap-4">
        <span className="text-[0.9rem] text-text-secondary font-semibold">
          {books.length}{" "}
          {language === "de" ? "Bücher im Katalog" : "books in catalog"}
        </span>

        <div className="flex items-center gap-4 flex-wrap">
          <div className="flex items-center gap-2">
            <label
              htmlFor="sort-select"
              className="text-[0.85rem] text-text-muted font-semibold"
            >
              {language === "de" ? "Sortieren nach:" : "Sort by:"}
            </label>
            <select
              id="sort-select"
              className="select-filter-custom bg-bg-input border-2 border-border-color shadow-sm rounded-sm py-1.5 pl-4 pr-10 text-[0.85rem] text-text-primary outline-none transition-all duration-100 cursor-pointer focus:border-accent-primary focus:shadow-[3px_3px_0px_0px_var(--accent-primary)] hover:border-border-hover"
              value={localSortBy}
              onChange={(e) => setLocalSortBy(e.target.value)}
            >
              <option
                value="rating"
                className="bg-bg-sidebar text-text-primary p-2"
              >
                {language === "de" ? "Beste Bewertung" : "Top Rated"} ⭐
              </option>
              <option
                value="reviews"
                className="bg-bg-sidebar text-text-primary p-2"
              >
                {language === "de" ? "Die meisten Rezensionen" : "Most Reviews"}{" "}
                💬
              </option>
              <option
                value="title"
                className="bg-bg-sidebar text-text-primary p-2"
              >
                {language === "de" ? "Titel (A-Z)" : "Title (A-Z)"}
              </option>
              <option
                value="price-low"
                className="bg-bg-sidebar text-text-primary p-2"
              >
                {language === "de"
                  ? "Preis: Aufsteigend"
                  : "Price: Low to High"}
              </option>
              <option
                value="price-high"
                className="bg-bg-sidebar text-text-primary p-2"
              >
                {language === "de" ? "Preis: Absteigend" : "Price: High to Low"}
              </option>
            </select>
          </div>

          <button
            className="bg-accent-primary text-white light:text-text-primary border-2 border-border-color shadow-sm rounded-sm px-4 py-1.5 font-bold inline-flex items-center gap-2 cursor-pointer transition-all duration-100 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-md hover:shadow-shadow-color active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0px_0px_var(--shadow-color)]"
            onClick={handleAddBookMock}
          >
            <Plus size={16} />
            <span>{t.addNewBook}</span>
          </button>
        </div>
      </div>

      {/* Book cards grid */}
      <div className="grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-8">
        {books.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
    </>
  );
}
