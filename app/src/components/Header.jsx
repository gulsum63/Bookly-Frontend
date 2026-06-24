import { useLocation } from "react-router-dom";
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
} from "lucide-react";

export default function Header({ setIsMobileOpen, onLoginClick }) {
  const { theme, setTheme, language, setLanguage } = useApp();
  const location = useLocation();
  const t = translations[language];
  const dispatch = useDispatch();
  const currentUser = useSelector(selectCurrentUser);
  const isLoggedIn = useSelector(selectIsLoggedIn);
  const filters = useSelector(selectFilters);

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
    <header className="h-[70px] bg-bg-sidebar border-b-[3px] border-border-color flex items-center justify-between px-12 max-md:px-4 sticky top-0 z-[100]">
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
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-accent-primary text-white border-2 border-border-color shadow-sm flex items-center justify-center font-heading font-extrabold text-sm uppercase">
              {currentUser.username.charAt(0)}
            </div>
            <span className="font-bold text-sm max-sm:hidden">{currentUser.username}</span>
            <button
              className="bg-none border-none text-text-secondary hover:text-accent-primary cursor-pointer flex items-center justify-center transition-colors duration-100"
              onClick={() => dispatch(logout())}
              title={language === "de" ? "Abmelden" : "Logout"}
            >
              <LogOut size={18} />
            </button>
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
