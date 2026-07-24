import Profile from "./profile/Profile";
import NotFound from "./components/NotFound";
import PdfReader from "./components/PdfReader";
import AdminRoute from "./components/AdminRoute";
import EditBook from "./components/EditBook";
import AdminDashboard from "./components/AdminDashboard";
import Admin from "./components/Admin";
import Wishlist from "./wishlist/Wishlist.jsx";
import Cart from "./cart/Cart";
import React from "react";
import { Navigate, Route, Routes } from "react-router-dom";

import Home from "./home/Home";
import Courses from "./courses/Courses";
import Signup from "./components/Signup";
import About from "./about/About";
import Contact from "./contact/Contact";

import ScrollToTop from "./components/ScrollToTop";

import { Toaster } from "react-hot-toast";
import { useAuth } from "./context/AuthProvider";

function App() {
  const [authUser] = useAuth();

  return (
    <div className="dark:bg-slate-900 dark:text-white min-h-screen">
      <ScrollToTop />

      <Routes>
        <Route
          path="/admin"
          element={
            <AdminRoute>
              <Admin />
            </AdminRoute>
          }
        />

        <Route
          path="/admin/dashboard"
          element={
            <AdminRoute>
              <AdminDashboard />
            </AdminRoute>
          }
        />

        <Route
          path="/admin/books/:id"
          element={
            <AdminRoute>
              <EditBook />
            </AdminRoute>
          }
        />
        <Route path="/" element={<Home />} />

        <Route
          path="/course"
          element={
            authUser ? (
              <Courses />
            ) : (
              <Navigate to="/signup" />
            )
          }
        />

        <Route
          path="/profile"
          element={<Profile />}
        />
        <Route path="/book/:id/read" element={<PdfReader />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="*" element={<NotFound />} />
      </Routes>

      <Toaster position="top-right" />
    </div>
  );
}

export default App;