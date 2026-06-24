import { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useDispatch, useSelector, useStore } from "react-redux";
import { AppProvider, useApp } from "./context/AppContext";
import { translations } from "./data/translations";
import { login, clearAuthError, selectAuthError } from "./store/slices/authSlice";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Modal from "./components/Modal";
import ExploreBooksView from "./views/ExploreBooksView";
import BookDetailsView from "./views/BookDetailsView";
import MyReviewsView from "./views/MyReviewsView";
import "./App.css";

function AppContent() {
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [usernameInput, setUsernameInput] = useState("");
  const [passwordInput, setPasswordInput] = useState("");
  const dispatch = useDispatch();
  const store = useStore();
  const { language } = useApp();
  const t = translations[language];
  const authError = useSelector(selectAuthError);

  const closeLoginModal = () => {
    setIsLoginOpen(false);
    dispatch(clearAuthError());
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    dispatch(login({ username: usernameInput, password: passwordInput }));
    // login ist ein synchroner Reducer → der Store ist sofort aktualisiert
    if (store.getState().auth.currentUser) {
      setIsLoginOpen(false);
      setUsernameInput("");
      setPasswordInput("");
    }
  };

  return (
    <div className="flex w-full min-h-screen relative bg-bg-app text-text-primary font-sans">
      {isMobileSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/45 backdrop-blur-sm z-[999]"
          onClick={() => setIsMobileSidebarOpen(false)}
        />
      )}

      <Sidebar
        isMobileOpen={isMobileSidebarOpen}
        setIsMobileOpen={setIsMobileSidebarOpen}
      />

      <main className="flex-1 flex flex-col min-h-screen min-w-0 relative transition-[padding-bottom] duration-150 max-md:pb-[60px]">
        <Header
          setIsMobileOpen={setIsMobileSidebarOpen}
          onLoginClick={() => setIsLoginOpen(true)}
        />

        <div className="flex-1 overflow-y-auto p-8 max-md:p-4 flex flex-col">
          <Routes>
            <Route path="/" element={<ExploreBooksView />} />
            <Route path="/book/:id" element={<BookDetailsView />} />
            <Route path="/reviews" element={<MyReviewsView />} />
          </Routes>
        </div>
      </main>

      <Modal isOpen={isLoginOpen} onClose={closeLoginModal} title={t.signIn}>
        <form onSubmit={handleLoginSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-[0.85rem] text-text-secondary font-semibold">
              {t.username}
            </label>
            <input
              type="text"
              autoFocus
              className="w-full h-10 px-3 bg-bg-input border-2 border-border-color rounded-sm text-text-primary outline-none transition-all duration-100 focus:border-accent-primary focus:shadow-[3px_3px_0px_0px_var(--accent-primary)]"
              value={usernameInput}
              onChange={(e) => setUsernameInput(e.target.value)}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[0.85rem] text-text-secondary font-semibold">
              {t.password}
            </label>
            <input
              type="password"
              className="w-full h-10 px-3 bg-bg-input border-2 border-border-color rounded-sm text-text-primary outline-none transition-all duration-100 focus:border-accent-primary focus:shadow-[3px_3px_0px_0px_var(--accent-primary)]"
              value={passwordInput}
              onChange={(e) => setPasswordInput(e.target.value)}
            />
          </div>

          {authError && (
            <span className="text-sm font-semibold text-red-500">{authError}</span>
          )}

          <button
            type="submit"
            className="bg-accent-primary text-white light:text-text-primary border-2 border-border-color shadow-sm rounded-sm px-4 py-2 font-bold inline-flex items-center justify-center gap-2 cursor-pointer transition-all duration-100 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-md hover:shadow-shadow-color active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0px_0px_var(--shadow-color)]"
          >
            {t.signIn}
          </button>
        </form>
      </Modal>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <Router>
        <AppContent />
      </Router>
    </AppProvider>
  );
}
