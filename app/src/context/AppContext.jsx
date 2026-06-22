import { createContext, useContext, useState, useEffect } from "react";
import { initialBooks } from "../data/mockData";

// AppContext macht UI-level state (theme, language).
// books ist noch hier damit die views über den sprint noch funktionieren
const AppContext = createContext(null);

export const AppProvider = ({ children }) => {
  const [theme, setTheme] = useState("dark");
  const [language, setLanguage] = useState("de");
  const [books] = useState(initialBooks);

  useEffect(() => {
    document.documentElement.className = theme;
  }, [theme]);

  return (
    <AppContext.Provider
      value={{ theme, setTheme, language, setLanguage, books }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used within an AppProvider");
  return context;
};
