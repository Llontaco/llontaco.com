import { useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import Footer from "./components/Footer";
import { FloatingWhats } from "./components/Widgets";
import HomePage from "./pages/HomePage";
import CategoryPage from "./pages/CategoryPage";

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  return (
    <div className="min-h-screen">
      <Header onMenu={() => setMenuOpen(true)} />

      <div className="mx-auto flex max-w-[1600px]">
        <Sidebar open={menuOpen} onClose={() => setMenuOpen(false)} />

        <main className="min-w-0 flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/categoria/:id" element={<CategoryPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
          <Footer />
        </main>
      </div>

      <FloatingWhats />
    </div>
  );
}
