import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useEffect, useState } from "react";

import Navbar from "./components/Navbar";
import ThemeToggle from "./components/ThemeToggle";

import Home from "./pages/Home";
import Properties from "./pages/Properties";
import PropertyDetails from "./pages/PropertyDetails";
import Contact from "./pages/Contact";
import Admin from "./pages/Admin";
import AdminLogin from "./pages/AdminLogin";
import Wishlist from "./pages/Wishlist";
import Booking from "./pages/Booking";
import NotFound from "./pages/NotFound";

import Compare from "./pages/Compare";

function App() {
  const [wishlist, setWishlist] = useState(() => {
    const savedWishlist = localStorage.getItem("wishlist");
    return savedWishlist ? JSON.parse(savedWishlist) : [];
  });

  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(() => {
    return localStorage.getItem("adminLoggedIn") === "true";
  });

  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("theme") !== "light";
  });

  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem("theme", darkMode ? "dark" : "light");
    document.body.className = darkMode ? "dark-theme" : "light-theme";
  }, [darkMode]);

  return (
    <BrowserRouter>
      <Navbar wishlistCount={wishlist.length} />

      <ThemeToggle darkMode={darkMode} setDarkMode={setDarkMode} />

      <Routes>
        <Route
          path="/"
          element={<Home wishlist={wishlist} setWishlist={setWishlist} />}
        />

        <Route path="/compare" element={<Compare />} />

        <Route
          path="/properties"
          element={
            <Properties wishlist={wishlist} setWishlist={setWishlist} />
          }
        />

        <Route path="/property/:id" element={<PropertyDetails />} />
        <Route path="/contact" element={<Contact />} />

        <Route
          path="/wishlist"
          element={
            <Wishlist wishlist={wishlist} setWishlist={setWishlist} />
          }
        />

        <Route path="/booking" element={<Booking />} />

        <Route
          path="/admin-login"
          element={
            <AdminLogin setIsAdminLoggedIn={setIsAdminLoggedIn} />
          }
        />

        <Route
          path="/admin"
          element={
            isAdminLoggedIn ? (
              <Admin />
            ) : (
              <Navigate to="/admin-login" replace />
            )
          }
        />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;