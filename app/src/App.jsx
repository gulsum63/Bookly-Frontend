import { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useDispatch, useSelector, useStore } from "react-redux";
import { AppProvider, useApp } from "./context/AppContext";
import { translations } from "./data/translations";
import { login, register, clearAuthError, selectAuthError } from "./store/slices/authSlice";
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
  const [authTab, setAuthTab] = useState("signin"); // "signin" | "register"
  const [usernameInput, setUsernameInput] = useState("");
  const [emailInput, setEmailInput] = useState("");
  const [passwordInput, setPasswordInput] = useState("");
  const [confirmPasswordInput, setConfirmPasswordInput] = useState("");
  const [formError, setFormError] = useState("");
  const dispatch = useDispatch();
  const store = useStore();
  const { language } = useApp();
  const t = translations[language];
  const authError = useSelector(selectAuthError);

  const resetAuthForm = () => {
    setUsernameInput("");
    setEmailInput("");
    setPasswordInput("");
    setConfirmPasswordInput("");
    setFormError("");
    dispatch(clearAuthError());
  };

  const closeLoginModal = () => {
    setIsLoginOpen(false);
    setAuthTab("signin");
    resetAuthForm();
  };

  const switchTab = (tab) => {
    setAuthTab(tab);
    setFormError("");
    dispatch(clearAuthError());
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    dispatch(login({ username: usernameInput, password: passwordInput }));
    // login ist ein synchroner Reducer → der Store ist sofort aktualisiert
    if (store.getState().auth.currentUser) {
      closeLoginModal();
    }
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    if (!usernameInput || !emailInput || !passwordInput || !confirmPasswordInput) {
      setFormError(t.fieldsAllRequired);
      return;
    }
    if (passwordInput !== confirmPasswordInput) {
      setFormError(t.passwordMismatch);
      return;
    }
    setFormError("");
    dispatch(
      register({
        username: usernameInput,
        email: emailInput,
        password: passwordInput,
      })
    );
    // register ist ein synchroner Reducer → der Store ist sofort aktualisiert
    if (store.getState().auth.currentUser) {
      closeLoginModal();
    }
  };

  return (
    <div className="flex w-full min-h-screen relative bg-bg-app text-text-primary font-sans">
      {isMobileSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/45 backdrop-blur-sm z-999"
          onClick={() => setIsMobileSidebarOpen(false)}
        />
      )}

      <Sidebar
        isMobileOpen={isMobileSidebarOpen}
        setIsMobileOpen={setIsMobileSidebarOpen}
      />

      <main className="flex-1 flex flex-col min-h-screen min-w-0 relative transition-[padding-bottom] duration-150 max-md:pb-15">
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

      <Modal
        isOpen={isLoginOpen}
        onClose={closeLoginModal}
        title={authTab === "signin" ? t.signIn : t.register}
      >
        {/* Tab-Umschalter: Sign In / Register */}
        <div className="flex gap-2 p-1 bg-bg-input border-2 border-border-color rounded-sm">
          <button
            type="button"
            onClick={() => switchTab("signin")}
            className={`flex-1 py-2 rounded-sm text-sm font-bold transition-all duration-100 cursor-pointer ${
              authTab === "signin"
                ? "bg-accent-primary text-white border-2 border-border-color shadow-[2px_2px_0px_0px_var(--shadow-color)]"
                : "border-2 border-transparent text-text-secondary hover:text-text-primary"
            }`}
          >
            {t.signIn}
          </button>
          <button
            type="button"
            onClick={() => switchTab("register")}
            className={`flex-1 py-2 rounded-sm text-sm font-bold transition-all duration-100 cursor-pointer ${
              authTab === "register"
                ? "bg-accent-primary text-white border-2 border-border-color shadow-[2px_2px_0px_0px_var(--shadow-color)]"
                : "border-2 border-transparent text-text-secondary hover:text-text-primary"
            }`}
          >
            {t.register}
          </button>
        </div>

        <form
          onSubmit={authTab === "signin" ? handleLoginSubmit : handleRegisterSubmit}
          className="flex flex-col gap-4"
        >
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

          {authTab === "register" && (
            <div className="flex flex-col gap-1.5">
              <label className="text-[0.85rem] text-text-secondary font-semibold">
                {t.email}
              </label>
              <input
                type="email"
                className="w-full h-10 px-3 bg-bg-input border-2 border-border-color rounded-sm text-text-primary outline-none transition-all duration-100 focus:border-accent-primary focus:shadow-[3px_3px_0px_0px_var(--accent-primary)]"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
              />
            </div>
          )}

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

          {authTab === "register" && (
            <div className="flex flex-col gap-1.5">
              <label className="text-[0.85rem] text-text-secondary font-semibold">
                {t.confirmPassword}
              </label>
              <input
                type="password"
                className="w-full h-10 px-3 bg-bg-input border-2 border-border-color rounded-sm text-text-primary outline-none transition-all duration-100 focus:border-accent-primary focus:shadow-[3px_3px_0px_0px_var(--accent-primary)]"
                value={confirmPasswordInput}
                onChange={(e) => setConfirmPasswordInput(e.target.value)}
              />
            </div>
          )}

          {(formError || authError) && (
            <span className="text-sm font-semibold text-red-500">
              {formError || authError}
            </span>
          )}

          <button
            type="submit"
            className="bg-accent-primary text-white light:text-text-primary border-2 border-border-color shadow-sm rounded-sm px-4 py-2 font-bold inline-flex items-center justify-center gap-2 cursor-pointer transition-all duration-100 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-md hover:shadow-shadow-color active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0px_0px_var(--shadow-color)]"
          >
            {authTab === "signin" ? t.signIn : t.register}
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
