import { createContext, useContext, useState, useEffect } from "react";

// ─────────────────────────────────────────────────────────────────────────────
// AppContext is responsible ONLY for UI-level state: theme and language.
//
// ⚠️  WHY BOOKS WERE REMOVED FROM HERE:
//   Previously, `books` was stored in this context as a plain useState that
//   was initialised once from mockData and never updated again.
//   Meanwhile, ALL writes (addBook, updateBook, deleteBook) were dispatched
//   to Redux.  That created two separate, out-of-sync lists:
//     • Redux  → always up-to-date (receives every add / edit / delete)
//     • AppContext → frozen snapshot of the initial data (never changes)
//
//   The catalog grid read from Redux  → showed the new/edited book ✓
//   The detail page read from AppContext → couldn't find the new/edited book ✗
//     → "Book not found" error on newly added books
//     → edits invisible on the detail page
//
//   Fix: remove `books` from context entirely.
//   Any component that needs book data must now use:
//     const books = useSelector(selectAllBooks);          // full list
//     const books = useSelector(selectFilteredBooks);     // filtered list
// ─────────────────────────────────────────────────────────────────────────────

const AppContext = createContext(null);

export const AppProvider = ({ children }) => {
  // Theme controls the <html> class so CSS variables switch between
  // "dark" and "light" mode globally.
  const [theme, setTheme] = useState("dark");

  // Language switches between German ("de") and English ("en") UI strings.
  const [language, setLanguage] = useState("de");

  // Apply the current theme class to <html> whenever theme changes.
  useEffect(() => {
    document.documentElement.className = theme;
  }, [theme]);

  return (
    // Only expose theme + language — no books here anymore.
    <AppContext.Provider value={{ theme, setTheme, language, setLanguage }}>
      {children}
    </AppContext.Provider>
  );
};

// Custom hook — throws a clear error if used outside <AppProvider>.
export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used within an AppProvider");
  return context;
};
