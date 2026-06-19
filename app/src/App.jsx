import { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AppProvider } from "./context/AppContext";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import ExploreBooksView from "./views/ExploreBooksView";
import BookDetailsView from "./views/BookDetailsView";
import MyReviewsView from "./views/MyReviewsView";
import "./App.css";

function AppContent() {
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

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
        <Header setIsMobileOpen={setIsMobileSidebarOpen} />

        <div className="flex-1 overflow-y-auto p-8 max-md:p-4 flex flex-col">
          <Routes>
            <Route path="/" element={<ExploreBooksView />} />
            <Route path="/book/:id" element={<BookDetailsView />} />
            <Route path="/reviews" element={<MyReviewsView />} />
          </Routes>
        </div>
      </main>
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
