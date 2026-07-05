import { useWishlist } from "../context/WishlistProvider";
import { useCart } from "../context/CartProvider";
import React, { useEffect, useState } from "react";
import { NavLink, Link } from "react-router-dom";
import Login from "./Login";
import Logout from "./Logout";
import { useAuth } from "../context/AuthProvider";

function Navbar() {
  const { cart } = useCart();
  const { wishlist } = useWishlist();
  const [authUser] = useAuth();

  const [theme, setTheme] = useState(
    localStorage.getItem("theme") || "light"
  );

  const [menuOpen, setMenuOpen] = useState(false);
  const [sticky, setSticky] = useState(false);

  useEffect(() => {
    const html = document.documentElement;

    if (theme === "dark") {
      html.classList.add("dark");
    } else {
      html.classList.remove("dark");
    }

    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    const handleScroll = () => {
      setSticky(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navClass = ({ isActive }) =>
    isActive
      ? "text-pink-500 font-semibold"
      : "hover:text-pink-500 duration-200";

  return (
    <div
      className={`fixed top-0 left-0 right-0 z-50 ${sticky
        ? "bg-white shadow-md dark:bg-slate-900"
        : "bg-white dark:bg-slate-900"
        }`}
    >
      <div className="max-w-screen-2xl mx-auto px-4 md:px-20">

        <div className="flex justify-between items-center h-16">

          {/* Logo */}
          <NavLink
            to="/"
            className="text-2xl font-bold text-pink-500"
          >
            BookStore
          </NavLink>

          {/* Desktop Menu */}
          <ul className="hidden md:flex gap-6 text-lg">

            <li>
              <NavLink to="/" className={navClass}>
                Home
              </NavLink>
            </li>

            <li>
              <NavLink to="/course" className={navClass}>
                All Books
              </NavLink>
            </li>

            <li>
              <NavLink to="/about" className={navClass}>
                About
              </NavLink>
            </li>

            <li>
              <NavLink to="/contact" className={navClass}>
                Contact
              </NavLink>
            </li>

            {authUser?.role === "admin" && (
              <li>
                <NavLink
                  to="/admin/dashboard"
                  className={navClass}
                >
                  Admin Panel
                </NavLink>
              </li>
            )}

          </ul>
          {/* Right */}
          <div className="flex items-center gap-3">

            {/* Cart */}
            <Link
              to="/wishlist"
              className="btn btn-sm relative"
            >
              ❤️

              {wishlist.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-pink-500 text-white text-xs px-2 rounded-full">
                  {wishlist.length}
                </span>
              )}
            </Link>
            <Link
              to="/cart"
              className="btn btn-sm relative"
            >
              🛒

              {cart.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-pink-500 text-white text-xs px-2 rounded-full">
                  {cart.length}
                </span>
              )}
            </Link>

            {/* Theme */}
            <button
              onClick={() =>
                setTheme(theme === "dark" ? "light" : "dark")
              }
              className="btn btn-sm"
            >
              {theme === "dark" ? "🌞" : "🌙"}
            </button>

            {/* Mobile Menu */}
<button
  className="md:hidden text-2xl btn btn-sm"
  onClick={() => setMenuOpen(!menuOpen)}
>
  ☰
</button>

{/* Login */}
{authUser ? (
  <Logout />
) : (
  <>
    <button
      className="btn bg-pink-500 text-white hover:bg-pink-700"
      onClick={() =>
        document.getElementById("my_modal_3").showModal()
      }
    >
      Login
    </button>

    <Login />
  </>
)}
          </div>
        </div>

        {/* Mobile Links */}
        {menuOpen && (
          <ul className="md:hidden pb-4 space-y-3 text-lg">
            <li><NavLink to="/" className={navClass}>Home</NavLink></li>
            <li><NavLink to="/course" className={navClass}>All Books</NavLink></li>
            <li><NavLink to="/about" className={navClass}>About</NavLink></li>
            <li><NavLink to="/contact" className={navClass}>Contact</NavLink></li>
          </ul>
        )}

      </div>
    </div>
  );
}

export default Navbar;