import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useApp } from "../context/AppContext";
import { setSearchQuery, selectFilters } from "../store/slices/bookSlice";
import { translations } from "../data/translations";
import { logout, selectCurrentUser, selectIsLoggedIn } from "../store/slices/authSlice";
import {
  Search,
  Sun,
  Moon,
  Languages,
  Menu,
  User,
  LogOut,
  SlidersHorizontal,
  Star,
  ChevronDown,
} from "lucide-react";

export default function Header({ setIsMobileOpen, onLoginClick }) {
  const { theme, setTheme, language, setLanguage } = useApp();
  const location = useLocation();
  const t = translations[language];
  const dispatch = useDispatch();
  const currentUser = useSelector(selectCurrentUser);
  const isLoggedIn = useSelector(selectIsLoggedIn);
  const filters = useSelector(selectFilters);
  const [isAccountOpen, setIsAccountOpen] = useState(false);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === "de" ? "en" : "de"));
  };

  const getHeaderTitle = () => {
    if (location.pathname.startsWith("/book/")) {
      return language === "de" ? "Buchdetails" : "Book Details";
    }
    switch (location.pathname) {
      case "/":
        return "Bookly";
      case "/reviews":
        return t.myReviews;
      default:
        return "Bookly";
    }
  };

  const isDetailsPage = location.pathname.startsWith("/book/");

  return (
    <header className="h-[70px] bg-bg-sidebar border-b-[3px] border-border-color flex items-center justify-between px-12 max-md:px-4 sticky top-0 z-100">
      <div className="font-heading text-[1.25rem] font-extrabold flex items-center gap-3">
        <button
          className="hidden max-md:flex w-8 h-8 rounded bg-bg-sidebar border border-border-color text-text-secondary items-center justify-center cursor-pointer transition-all duration-100 hover:text-accent-primary hover:border-accent-primary"
          onClick={() => setIsMobileOpen(true)}
        >
          <Menu size={20} />
        </button>
        <span>{getHeaderTitle()}</span>
      </div>

      {!isDetailsPage ? (
        <div className="relative flex items-center grow max-w-[450px] mx-8 max-md:mx-2">
          <Search className="absolute left-4 text-text-muted pointer-events-none w-[18px] h-[18px]" />
          <input
            type="text"
            className="w-full h-10 pl-10 pr-10 bg-bg-input border-2 border-border-color shadow-sm rounded-sm text-text-primary outline-none transition-all duration-100 focus:border-accent-primary focus:shadow-[3px_3px_0px_0px_var(--accent-primary)]"
            placeholder={t.searchPlaceholder}
            value={filters.searchQuery}
            onChange={(e) => dispatch(setSearchQuery(e.target.value))}
          />
          {location.pathname === "/" && (
            <button
              className="absolute right-3 hidden max-md:flex text-text-muted hover:text-accent-primary"
              onClick={() => setIsMobileOpen(true)}
              title={language === "de" ? "Filter öffnen" : "Open Filters"}
            >
              <SlidersHorizontal size={16} />
            </button>
          )}
        </div>
      ) : (
        <div className="grow"></div>
      )}

      <div className="flex items-center gap-6 max-md:gap-4">
        <button
          className="bg-none border-none text-text-secondary hover:text-text-primary cursor-pointer flex items-center justify-center transition-colors duration-100"
          onClick={toggleTheme}
          title={t.themeAdjust}
        >
          {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        <button
          className="bg-none border-none text-text-secondary hover:text-text-primary cursor-pointer flex items-center gap-1 transition-colors duration-100"
          onClick={toggleLanguage}
          title={language === "de" ? "Switch to English" : "Auf Deutsch wechseln"}
        >
          <Languages size={18} />
          <span className="text-[0.85rem] font-bold">{language.toUpperCase()}</span>
        </button>

        {isLoggedIn ? (
          <div className="relative">
            <button
              className="flex items-center gap-2.5 bg-none border-none cursor-pointer"
              onClick={() => setIsAccountOpen((prev) => !prev)}
              aria-haspopup="menu"
              aria-expanded={isAccountOpen}
            >
              <div className="w-8 h-8 rounded-full bg-accent-primary text-white border-2 border-border-color shadow-sm flex items-center justify-center font-heading font-extrabold text-sm uppercase">
                {currentUser.username.charAt(0)}
              </div>
              <span className="font-bold text-sm text-text-primary max-sm:hidden">
                {currentUser.username}
              </span>
              <ChevronDown
                size={16}
                className={`text-text-secondary transition-transform duration-150 max-sm:hidden ${
                  isAccountOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {isAccountOpen && (
              <>
                {/* Transparenter Overlay-Hintergrund: schließt das Dropdown bei Klick außerhalb */}
                <div
                  className="fixed inset-0 z-150"
                  onClick={() => setIsAccountOpen(false)}
                />
                <div
                  role="menu"
                  className="absolute right-0 top-[calc(100%+12px)] z-200 w-56 bg-bg-card border-[3px] border-border-color shadow-[6px_6px_0px_0px_var(--shadow-color)] rounded flex flex-col overflow-hidden animate-modal-in"
                >
                  <div className="px-4 py-3 border-b-[3px] border-border-color">
                    <div className="font-heading font-extrabold text-sm text-text-primary truncate">
                      {currentUser.username}
                    </div>
                    <div className="text-xs text-text-muted capitalize">
                      {currentUser.role}
                    </div>
                  </div>

                  <Link
                    to="/reviews"
                    role="menuitem"
                    onClick={() => setIsAccountOpen(false)}
                    className="flex items-center gap-3 px-4 py-3 text-sm font-bold text-text-secondary hover:bg-bg-nav-hover hover:text-text-primary transition-colors duration-100"
                  >
                    <Star size={16} />
                    <span>{t.myReviews}</span>
                  </Link>

                  <button
                    role="menuitem"
                    className="flex items-center gap-3 px-4 py-3 text-left text-sm font-bold text-text-secondary hover:bg-bg-nav-hover hover:text-accent-primary transition-colors duration-100 border-t border-border-color cursor-pointer"
                    onClick={() => {
                      setIsAccountOpen(false);
                      dispatch(logout());
                    }}
                  >
                    <LogOut size={16} />
                    <span>{t.signOut}</span>
                  </button>
                </div>
              </>
            )}
          </div>
        ) : (
          <button
            className="bg-accent-primary text-white light:text-text-primary border-2 border-border-color shadow-sm rounded-sm px-4 py-1.5 font-bold inline-flex items-center gap-2 cursor-pointer transition-all duration-100 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-md hover:shadow-shadow-color active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0px_0px_var(--shadow-color)]"
            onClick={onLoginClick}
          >
            <User size={16} />
            <span className="max-sm:hidden">{t.signIn}</span>
          </button>
        )}
      </div>
    </header>
  );
}
