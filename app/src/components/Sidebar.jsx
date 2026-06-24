import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { useSelector, useDispatch } from "react-redux";
import { selectFilters, toggleGenre, toggleLanguage, setPriceRange, setMinRating, setMaxRating, toggleAuthor, clearFilters, setAllFilters } from "../store/slices/bookSlice";
import { translations } from "../data/translations";
import { ALL_GENRES, ALL_AUTHORS } from "../data/mockData";
import Modal from "./Modal";
import {
  BookOpen,
  Layers,
  Star,
  X,
  ChevronUp,
  ChevronDown,
  SlidersHorizontal,
  Search,
} from "lucide-react";

export default function Sidebar({ isMobileOpen, setIsMobileOpen }) {
  const { language } = useApp();
  const location = useLocation();
  const t = translations[language];

  const [collapsibles, setCollapsibles] = useState({
    genre: true,
    author: true,
    price: true,
    language: true,
    rating: true,
  });

  const [activeModal, setActiveModal] = useState(null); // 'genre' | 'author' | null
  const [modalSearchQuery, setModalSearchQuery] = useState("");
  const [modalSelectedItems, setModalSelectedItems] = useState([]);

  const dispatch = useDispatch();
  const filters = useSelector(selectFilters);

  const handleOpenModal = (type) => {
    setActiveModal(type);
    setModalSearchQuery("");
    setModalSelectedItems(type === "genre" ? [...filters.genres] : [...filters.authors]);
  };

  const handleCloseModal = () => {
    setActiveModal(null);
  };

  const handleApplyModal = () => {
    if (activeModal === "genre") {
      dispatch(setAllFilters({ genres: modalSelectedItems }));
    } else if (activeModal === "author") {
      dispatch(setAllFilters({ authors: modalSelectedItems }));
    }
    handleCloseModal();
  };

  const handleClearModalSelection = () => {
    setModalSelectedItems([]);
  };

  const toggleModalItem = (item) => {
    setModalSelectedItems((prev) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]
    );
  };

  const modalItemsList = activeModal === "genre" ? ALL_GENRES : ALL_AUTHORS;
  const filteredModalItems = modalItemsList.filter((item) =>
    item.toLowerCase().includes(modalSearchQuery.toLowerCase())
  );

  const toggleCollapsible = (key) => {
    setCollapsibles((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleClearLocalFilters = () => {
    dispatch(clearFilters());
  };

  const isExplorePage = location.pathname === "/";

  const hasActiveFilters =
    filters.genres.length > 0 ||
    filters.authors.length > 0 ||
    filters.languages.length > 0 ||
    filters.priceRange[0] > 0 ||
    filters.priceRange[1] < 100 ||
    filters.minRating > 0 ||
    filters.maxRating < 5;

  return (
    <aside
      className={`w-75 bg-bg-sidebar border-r-[3px] border-border-color p-8 flex flex-col shrink-0 overflow-y-auto max-h-screen sticky top-0 transition-transform duration-200 z-998 max-md:fixed max-md:top-0 max-md:left-0 max-md:h-screen max-md:z-1000 max-md:w-280px ${isMobileOpen ? "max-md:translate-x-0" : "max-md:-translate-x-full"}`}
    >
      <div className="flex items-center gap-3 mb-8 pl-2 relative">
        <div className="w-[38px] h-[38px] bg-accent-gradient border-2 border-border-color rounded shadow-[4px_4px_0px_0px_var(--accent-primary)] flex items-center justify-center text-white">
          <BookOpen size={20} />
        </div>
        <span className="font-heading text-[1.45rem] font-extrabold tracking-tight bg-accent-gradient bg-clip-text text-transparent">
          Bookly
        </span>
        <button
          className="hidden max-md:flex absolute right-0 top-1/2 -translate-y-1/2 text-text-secondary hover:text-accent-primary cursor-pointer bg-none border-none"
          onClick={() => setIsMobileOpen(false)}
        >
          <X size={18} />
        </button>
      </div>

      <nav>
        <ul className="list-none flex flex-col gap-1.5">
          <li>
            <NavLink
              to="/"
              onClick={() => setIsMobileOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-4 px-4 py-3 text-text-secondary rounded font-bold cursor-pointer text-[0.95rem] transition-all duration-100 border-2 border-transparent ${
                  isActive
                    ? "bg-accent-primary text-white border-border-color shadow-[4px_4px_0px_0px_var(--shadow-color)]"
                    : "hover:bg-bg-nav-hover hover:text-text-primary"
                }`
              }
            >
              <Layers size={20} />
              <span>{t.exploreBooks}</span>
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/reviews"
              onClick={() => setIsMobileOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-4 px-4 py-3 text-text-secondary rounded font-bold cursor-pointer text-[0.95rem] transition-all duration-100 border-2 border-transparent ${
                  isActive
                    ? "bg-accent-primary text-white border-border-color shadow-[4px_4px_0px_0px_var(--shadow-color)]"
                    : "hover:bg-bg-nav-hover hover:text-text-primary"
                }`
              }
            >
              <Star size={20} />
              <span>{t.myReviews}</span>
            </NavLink>
          </li>
        </ul>
      </nav>

      {isExplorePage && (
        <div className="flex flex-col gap-6 mt-8 pt-8 border-t border-border-color">
          <div className="flex justify-between items-center mb-2">
            <span className="font-heading text-lg font-bold text-text-primary">
              {t.filterHeader}
            </span>
            {hasActiveFilters && (
              <button
                className="text-xs font-bold text-accent-primary hover:underline bg-none border-none cursor-pointer"
                onClick={handleClearLocalFilters}
              >
                {t.clearAll}
              </button>
            )}
          </div>

          <div className="border-b-2 border-border-color py-4">
            <div
              className="flex justify-between items-center cursor-pointer font-heading text-sm font-bold text-text-primary hover:text-accent-primary select-none"
              onClick={() => toggleCollapsible("genre")}
            >
              <span>
                {t.genres} ({filters.genres.length})
              </span>
              {collapsibles.genre ? (
                <ChevronUp className="w-4 h-4 text-text-muted" />
              ) : (
                <ChevronDown className="w-4 h-4 text-text-muted" />
              )}
            </div>
            {collapsibles.genre && (
              <div className="flex flex-col gap-2.5 mt-3 pl-1">
                {ALL_GENRES.slice(0, 4).map((genre) => (
                  <label
                    key={genre}
                    className="checkbox-label flex items-center gap-3 cursor-pointer text-sm text-text-secondary font-semibold hover:text-text-primary"
                  >
                    <input
                      type="checkbox"
                      checked={filters.genres.includes(genre)}
                      onChange={() => dispatch(toggleGenre(genre))}
                    />
                    <span>{genre}</span>
                  </label>
                ))}
                <button
                  className="flex items-center gap-1.5 text-xs text-text-muted hover:text-accent-primary font-bold mt-2 bg-none border-none cursor-pointer"
                  onClick={() => handleOpenModal("genre")}
                >
                  <SlidersHorizontal size={12} />
                  {t.showMore}
                </button>
              </div>
            )}
          </div>

          <div className="border-b-2 border-border-color py-4">
            <div
              className="flex justify-between items-center cursor-pointer font-heading text-sm font-bold text-text-primary hover:text-accent-primary select-none"
              onClick={() => toggleCollapsible("author")}
            >
              <span>
                {t.authors} ({filters.authors.length})
              </span>
              {collapsibles.author ? (
                <ChevronUp className="w-4 h-4 text-text-muted" />
              ) : (
                <ChevronDown className="w-4 h-4 text-text-muted" />
              )}
            </div>
            {collapsibles.author && (
              <div className="flex flex-col gap-2.5 mt-3 pl-1">
                {ALL_AUTHORS.slice(0, 4).map((author) => (
                  <label
                    key={author}
                    className="checkbox-label flex items-center gap-3 cursor-pointer text-sm text-text-secondary font-semibold hover:text-text-primary"
                  >
                    <input
                      type="checkbox"
                      checked={filters.authors.includes(author)}
                      onChange={() => dispatch(toggleAuthor(author))}
                    />
                    <span>{author}</span>
                  </label>
                ))}
                <button
                  className="flex items-center gap-1.5 text-xs text-text-muted hover:text-accent-primary font-bold mt-2 bg-none border-none cursor-pointer"
                  onClick={() => handleOpenModal("author")}
                >
                  <SlidersHorizontal size={12} />
                  {t.showMore}
                </button>
              </div>
            )}
          </div>

          <div className="border-b-2 border-border-color py-4">
            <div
              className="flex justify-between items-center cursor-pointer font-heading text-sm font-bold text-text-primary hover:text-accent-primary select-none"
              onClick={() => toggleCollapsible("price")}
            >
              <span>{t.priceRange}</span>
              {collapsibles.price ? (
                <ChevronUp className="w-4 h-4 text-text-muted" />
              ) : (
                <ChevronDown className="w-4 h-4 text-text-muted" />
              )}
            </div>
            {collapsibles.price && (
              <div className="flex flex-col gap-2.5 mt-3 pl-1">
                <div className="price-slider-group flex flex-col gap-3 p-1">
                  <div className="dual-range-slider-container relative w-full h-5 flex items-center">
                    <div className="slider-track absolute h-1.5 w-full rounded-sm bg-border-color border border-border-color" />
                    <div
                      className="slider-range-fill absolute h-1.5 rounded-sm bg-accent-primary"
                      style={{
                        left: `${(filters.priceRange[0] / 100) * 100}%`,
                        right: `${100 - (filters.priceRange[1] / 100) * 100}%`,
                      }}
                    />
                    <input
                      type="range"
                      className="range-input range-min"
                      min="0"
                      max="100"
                      value={filters.priceRange[0]}
                      onChange={(e) =>
                        dispatch(setPriceRange([
                          Math.min(Number(e.target.value), filters.priceRange[1] - 1),
                          filters.priceRange[1]
                        ]))
                      }
                    />
                    <input
                      type="range"
                      className="range-input range-max"
                      min="0"
                      max="100"
                      value={filters.priceRange[1]}
                      onChange={(e) =>
                        dispatch(setPriceRange([
                          filters.priceRange[0],
                          Math.max(Number(e.target.value), filters.priceRange[0] + 1)
                        ]))
                      }
                    />
                  </div>
                  <div className="range-inputs-container flex items-center justify-between gap-2 mt-3">
                    <div className="range-input-wrapper relative flex-1 flex items-center">
                      <span className="range-input-currency absolute left-2 text-[0.8rem] text-text-muted">
                        €
                      </span>
                      <input
                        type="number"
                        className="range-number-input w-full h-8 pl-5 pr-2 bg-bg-input border-2 border-border-color rounded-sm text-[0.8rem] text-text-primary font-semibold outline-none transition-all duration-100 focus:border-accent-primary focus:shadow-[2px_2px_0px_0px_var(--accent-primary)]"
                        value={filters.priceRange[0]}
                        onChange={(e) =>
                          dispatch(setPriceRange([
                            Math.max(
                              0,
                              Math.min(Number(e.target.value), filters.priceRange[1]),
                            ),
                            filters.priceRange[1]
                          ]))
                        }
                      />
                    </div>
                    <span className="text-xs text-text-muted font-bold">
                      to
                    </span>
                    <div className="range-input-wrapper relative flex-1 flex items-center">
                      <span className="range-input-currency absolute left-2 text-[0.8rem] text-text-muted">
                        €
                      </span>
                      <input
                        type="number"
                        className="range-number-input w-full h-8 pl-5 pr-2 bg-bg-input border-2 border-border-color rounded-sm text-[0.8rem] text-text-primary font-semibold outline-none transition-all duration-100 focus:border-accent-primary focus:shadow-[2px_2px_0px_0px_var(--accent-primary)]"
                        value={filters.priceRange[1]}
                        onChange={(e) =>
                          dispatch(setPriceRange([
                            filters.priceRange[0],
                            Math.max(
                              filters.priceRange[0],
                              Math.min(Number(e.target.value), 100),
                            )
                          ]))
                        }
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="border-b-2 border-border-color py-4">
            <div
              className="flex justify-between items-center cursor-pointer font-heading text-sm font-bold text-text-primary hover:text-accent-primary select-none"
              onClick={() => toggleCollapsible("language")}
            >
              <span>{t.languages}</span>
              {collapsibles.language ? (
                <ChevronUp className="w-4 h-4 text-text-muted" />
              ) : (
                <ChevronDown className="w-4 h-4 text-text-muted" />
              )}
            </div>
            {collapsibles.language && (
              <div className="flex flex-col gap-2.5 mt-3 pl-1">
                {["English", "German", "Spanish"].map((lang) => (
                  <label
                    key={lang}
                    className="checkbox-label flex items-center gap-3 cursor-pointer text-sm text-text-secondary font-semibold hover:text-text-primary"
                  >
                    <input
                      type="checkbox"
                      checked={filters.languages.includes(lang)}
                      onChange={() => dispatch(toggleLanguage(lang))}
                    />
                    <span>{lang}</span>
                  </label>
                ))}
              </div>
            )}
          </div>

          <div className="border-b-2 border-border-color py-4">
            <div
              className="flex justify-between items-center cursor-pointer font-heading text-sm font-bold text-text-primary hover:text-accent-primary select-none"
              onClick={() => toggleCollapsible("rating")}
            >
              <span>{language === "de" ? "Bewertung" : "Rating"}</span>
              {collapsibles.rating ? (
                <ChevronUp className="w-4 h-4 text-text-muted" />
              ) : (
                <ChevronDown className="w-4 h-4 text-text-muted" />
              )}
            </div>
            {collapsibles.rating && (
              <div className="flex flex-col gap-2.5 mt-3 pl-1">
                <div className="price-slider-group flex flex-col gap-3 p-1">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="bg-accent-quaternary text-white light:text-text-primary font-bold border-2 border-border-color shadow-[2px_2px_0px_0px_var(--shadow-color)] rounded px-2.5 py-0.5 text-xs inline-flex items-center gap-1">
                      {filters.minRating.toFixed(1)} ⭐ bis{" "}
                      {filters.maxRating.toFixed(1)} ⭐
                    </span>
                  </div>
                  <div className="dual-range-slider-container relative w-full h-5 flex items-center">
                    <div className="slider-track absolute h-1.5 w-full rounded-sm bg-border-color border border-border-color" />
                    <div
                      className="slider-range-fill absolute h-1.5 rounded-sm bg-accent-primary"
                      style={{
                        left: `${(filters.minRating / 5) * 100}%`,
                        right: `${100 - (filters.maxRating / 5) * 100}%`,
                      }}
                    />
                    <input
                      type="range"
                      className="range-input range-min"
                      min="0"
                      max="5"
                      step="0.1"
                      value={filters.minRating}
                      onChange={(e) =>
                        dispatch(setMinRating(
                          Math.min(
                            Number(e.target.value),
                            filters.maxRating - 0.1,
                          )
                        ))
                      }
                    />
                    <input
                      type="range"
                      className="range-input range-max"
                      min="0"
                      max="5"
                      step="0.1"
                      value={filters.maxRating}
                      onChange={(e) =>
                        dispatch(setMaxRating(
                          Math.max(
                            Number(e.target.value),
                            filters.minRating + 0.1,
                          )
                        ))
                      }
                    />
                  </div>
                  <div className="mt-2 flex justify-between text-[0.75rem] text-text-muted">
                    <span>0.0</span>
                    <span>1.0</span>
                    <span>2.0</span>
                    <span>3.0</span>
                    <span>4.0</span>
                    <span>5.0</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      <Modal
        isOpen={activeModal !== null}
        onClose={handleCloseModal}
        title={activeModal === "genre" ? t.selectGenres : t.selectAuthors}
      >
        <div className="flex flex-col gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" size={16} />
            <input
              type="text"
              placeholder={activeModal === "genre" ? t.filterGenres : t.filterAuthors}
              className="w-full h-10 pl-10 pr-4 bg-bg-input border-2 border-border-color rounded-sm text-sm text-text-primary font-semibold outline-none transition-all duration-100 focus:border-accent-primary focus:shadow-[2px_2px_0px_0px_var(--accent-primary)]"
              value={modalSearchQuery}
              onChange={(e) => setModalSearchQuery(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-2 gap-3 max-h-[50vh] overflow-y-auto p-1">
            {filteredModalItems.map((item) => (
              <label
                key={item}
                className="checkbox-label flex items-center gap-3 cursor-pointer text-sm text-text-secondary font-semibold hover:text-text-primary"
              >
                <input
                  type="checkbox"
                  checked={modalSelectedItems.includes(item)}
                  onChange={() => toggleModalItem(item)}
                />
                <span className="truncate" title={item}>{item}</span>
              </label>
            ))}
            {filteredModalItems.length === 0 && (
              <span className="text-sm text-text-muted col-span-2">{t.noResults}</span>
            )}
          </div>

          <div className="flex items-center justify-between mt-2 pt-4 border-t-[3px] border-border-color">
            <button
              className="text-sm font-bold text-accent-primary hover:underline bg-none border-none cursor-pointer"
              onClick={handleClearModalSelection}
            >
              {t.clearSelection}
            </button>
            <div className="flex gap-3">
              <button
                className="px-4 py-2 rounded font-bold text-sm bg-bg-input text-text-primary border-2 border-border-color hover:bg-bg-sidebar transition-all shadow-[2px_2px_0px_0px_var(--shadow-color)] hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0px_0px_var(--shadow-color)] cursor-pointer"
                onClick={handleCloseModal}
              >
                {t.cancel}
              </button>
              <button
                className="px-4 py-2 rounded font-bold text-sm bg-accent-primary text-white border-2 border-border-color hover:bg-accent-secondary transition-all shadow-[2px_2px_0px_0px_var(--shadow-color)] hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0px_0px_var(--shadow-color)] cursor-pointer"
                onClick={handleApplyModal}
              >
                {t.applyFilters}
              </button>
            </div>
          </div>
        </div>
      </Modal>
    </aside>
  );
}
