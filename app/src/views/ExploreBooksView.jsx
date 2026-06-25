import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { translations } from "../data/translations";
import BookCard from "../components/BookCard";
import Modal from "../components/Modal";
import { Plus } from "lucide-react";
import { useSelector, useDispatch } from "react-redux";
import { selectFilteredBooks, selectFilters, setSortBy, setAllFilters, addBook } from "../store/slices/bookSlice";
import { selectIsAdmin } from "../store/slices/authSlice";

export default function ExploreBooksView() {
  const { language } = useApp();
  const t = translations[language];

  const dispatch = useDispatch();
  const isAdmin = useSelector(selectIsAdmin);
  const books = useSelector(selectFilteredBooks);
  const filters = useSelector(selectFilters);
  const [searchParams, setSearchParams] = useSearchParams();
  const isInitialized = useRef(false);

  const [isAddBookOpen, setIsAddBookOpen] = useState(false);
  const [form, setForm] = useState({ title: "", author: "", genre: "", price: "", language: "" });

  // Load URL filters into Redux on mount
  useEffect(() => {
    const urlFilters = {};
    if (searchParams.has("searchQuery")) urlFilters.searchQuery = searchParams.get("searchQuery");
    if (searchParams.has("genres")) urlFilters.genres = searchParams.get("genres").split(",");
    if (searchParams.has("authors")) urlFilters.authors = searchParams.get("authors").split(",");
    if (searchParams.has("languages")) urlFilters.languages = searchParams.get("languages").split(",");
    if (searchParams.has("minPrice") && searchParams.has("maxPrice")) {
      urlFilters.priceRange = [Number(searchParams.get("minPrice")), Number(searchParams.get("maxPrice"))];
    }
    if (searchParams.has("minRating")) urlFilters.minRating = Number(searchParams.get("minRating"));
    if (searchParams.has("maxRating")) urlFilters.maxRating = Number(searchParams.get("maxRating"));
    if (searchParams.has("sortBy")) urlFilters.sortBy = searchParams.get("sortBy");
    if (Object.keys(urlFilters).length > 0) {
      dispatch(setAllFilters(urlFilters));
    }
    isInitialized.current = true;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Sync Redux filters back to URL
  useEffect(() => {
    if (!isInitialized.current) return;
    const params = new URLSearchParams();
    if (filters.searchQuery) params.set("searchQuery", filters.searchQuery);
    if (filters.genres.length > 0) params.set("genres", filters.genres.join(","));
    if (filters.authors.length > 0) params.set("authors", filters.authors.join(","));
    if (filters.languages.length > 0) params.set("languages", filters.languages.join(","));
    if (filters.priceRange[0] > 0) params.set("minPrice", filters.priceRange[0]);
    if (filters.priceRange[1] < 100) params.set("maxPrice", filters.priceRange[1]);
    if (filters.minRating > 0) params.set("minRating", filters.minRating);
    if (filters.maxRating < 5) params.set("maxRating", filters.maxRating);
    if (filters.sortBy !== "rating") params.set("sortBy", filters.sortBy);
    setSearchParams(params, { replace: true });
  }, [filters, setSearchParams]);

  const handleFormChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleAddBookSubmit = () => {
    if (!form.title || !form.author) return;
    dispatch(addBook({
      title: form.title,
      author: form.author,
      genre: form.genre,
      price: parseFloat(form.price) || 0,
      language: form.language,
      description: "",
      ratingCount: 0,
      averageRating: 0,
    }));
    setForm({ title: "", author: "", genre: "", price: "", language: "" });
    setIsAddBookOpen(false);
  };

  return (
    <>
      <div className="border-b-2 border-border-color pb-4 mb-6 flex justify-between items-center flex-wrap gap-4">
        <span className="text-[0.9rem] text-text-secondary font-semibold">
          {books.length}{" "}
          {language === "de" ? "Bücher im Katalog" : "books in catalog"}
        </span>
        <div className="flex items-center gap-4 flex-wrap">
          <div className="flex items-center gap-2">
            <label htmlFor="sort-select" className="text-[0.85rem] text-text-muted font-semibold">
              {language === "de" ? "Sortieren nach:" : "Sort by:"}
            </label>
            <select
              id="sort-select"
              className="select-filter-custom bg-bg-input border-2 border-border-color shadow-sm rounded-sm py-1.5 pl-4 pr-10 text-[0.85rem] text-text-primary outline-none transition-all duration-100 cursor-pointer focus:border-accent-primary focus:shadow-[3px_3px_0px_0px_var(--accent-primary)] hover:border-border-hover"
              value={filters.sortBy}
              onChange={(e) => dispatch(setSortBy(e.target.value))}
            >
              <option value="rating" className="bg-bg-sidebar text-text-primary p-2">
                {language === "de" ? "Beste Bewertung" : "Top Rated"} ⭐</option>
              <option value="reviews" className="bg-bg-sidebar text-text-primary p-2">
                {language === "de" ? "Die meisten Rezensionen" : "Most Reviews"} 💬</option>
              <option value="title" className="bg-bg-sidebar text-text-primary p-2">
                {language === "de" ? "Titel (A-Z)" : "Title (A-Z)"}</option>
              <option value="price-low" className="bg-bg-sidebar text-text-primary p-2">
                {language === "de" ? "Preis: Aufsteigend" : "Price: Low to High"}</option>
              <option value="price-high" className="bg-bg-sidebar text-text-primary p-2">
                {language === "de" ? "Preis: Absteigend" : "Price: High to Low"}</option>
            </select>
          </div>

          {isAdmin && (
            <button
              className="flex items-center gap-2 bg-accent-primary text-white light:text-text-primary px-4 py-2 rounded-sm font-bold border-2 border-border-color shadow-[2px_2px_0px_0px_var(--shadow-color)] hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 transition-all cursor-pointer"
              onClick={() => setIsAddBookOpen(true)}
            >
              <Plus size={18} />
              <span>{t.addNewBook}</span>
            </button>
          )}
        </div>
      </div>

      {/* Book cards grid */}
      <div className="grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-8">
        {books.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>

      {/* Add Book Modal */}
      {isAddBookOpen && (
        <Modal
          isOpen={isAddBookOpen}
          onClose={() => setIsAddBookOpen(false)}
          title={language === "de" ? "Neues Buch hinzufügen" : "Add New Book"}
        >
          <div className="flex flex-col gap-3">
            {[
              { name: "title",    label: language === "de" ? "Titel"   : "Title"    },
              { name: "author",   label: language === "de" ? "Autor"   : "Author"   },
              { name: "genre",    label: "Genre"                                     },
              { name: "price",    label: language === "de" ? "Preis"   : "Price",   type: "number" },
              { name: "language", label: language === "de" ? "Sprache" : "Language" },
            ].map(({ name, label, type }) => (
              <input
                key={name}
                name={name}
                type={type ?? "text"}
                value={form[name]}
                onChange={handleFormChange}
                placeholder={label}
                className="bg-bg-input border-2 border-border-color rounded-sm px-3 py-2 text-sm text-text-primary outline-none focus:border-accent-primary transition-all"
              />
            ))}
            <button
              onClick={handleAddBookSubmit}
              disabled={!form.title || !form.author}
              className="bg-accent-primary text-white border-2 border-border-color rounded-sm px-4 py-2 font-bold mt-2 hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {language === "de" ? "Hinzufügen" : "Add Book"}
            </button>
          </div>
        </Modal>
      )}
    </>
  );
}