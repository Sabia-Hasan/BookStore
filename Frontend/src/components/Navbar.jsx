import React, { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthProvider";
import Login from "./Login";
import Logout from "./Logout";

function Navbar() {
  const [authUser] = useAuth();
  const navigate = useNavigate();

  const [theme, setTheme] = useState(
    localStorage.getItem("theme") || "light"
  );

  const [menuOpen, setMenuOpen] = useState(false);
  const [sticky, setSticky] = useState(false);

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }

    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    const handleScroll = () => {
      setSticky(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);

  const navClass = ({ isActive }) =>
    isActive
      ? "text-pink-500 font-semibold"
      : "hover:text-pink-500 duration-200";

  return (
    <div
      className={`fixed top-0 left-0 right-0 z-50 ${
        sticky
          ? "bg-white dark:bg-slate-900 shadow-md"
          : "bg-white dark:bg-slate-900"
      }`}
    >
      <div className="max-w-screen-2xl mx-auto px-4 md:px-20">

        <div className="flex justify-between items-center h-16">

          {/* Logo */}

          <NavLink
            to="/"
            className="text-xl md:text-2xl font-bold text-pink-500"
          >
            BookStore
          </NavLink>

          {/* Desktop Navigation */}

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

          {/* Right Side */}

          <div className="flex items-center gap-2 flex-shrink-0">

            {/* Theme (Desktop Only) */}

            <button
              onClick={() =>
                setTheme(theme === "dark" ? "light" : "dark")
              }
              className="hidden md:flex btn btn-sm"
            >
              {theme === "dark" ? "🌞" : "🌙"}
            </button>

            {/* Mobile Menu */}

            <button
              className="md:hidden btn btn-sm"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              ☰
            </button>

            {authUser ? (
              <div className="dropdown dropdown-end">

                <div
                  tabIndex={0}
                  role="button"
                  className="
                  w-9 h-9
                  md:w-10 md:h-10
                  rounded-full
                  bg-pink-500
                  text-white
                  flex
                  items-center
                  justify-center
                  font-bold
                  cursor-pointer
                  text-sm
                  md:text-base
                  "
                >
                  {authUser.fullname
                    ?.split(" ")
                    .map((word) => word[0])
                    .join("")
                    .substring(0, 2)
                    .toUpperCase()}
                </div>

                <ul
                  tabIndex={0}
                  className="dropdown-content menu bg-base-100 dark:bg-slate-800 rounded-box shadow w-64 mt-3 z-50"
                >

                  <li className="pointer-events-none p-3">

                    <span className="font-bold">
                      {authUser.fullname}
                    </span>

                    <span className="text-xs opacity-70">
                      {authUser.email}
                    </span>

                  </li>

                  <div className="divider my-0"></div>

                  <li>
                    <button onClick={() => navigate("/profile")}>
                      👤 My Profile
                    </button>
                  </li>

                  <li>
                    <button onClick={() => navigate("/wishlist")}>
                      ❤️ Wishlist
                    </button>
                  </li>

                  <li>
                    <button onClick={() => navigate("/cart")}>
                      🛒 Cart
                    </button>
                  </li>

                  {authUser.role === "admin" && (
                    <li>
                      <button
                        onClick={() =>
                          navigate("/admin/dashboard")
                        }
                      >
                        🛠 Admin Dashboard
                      </button>
                    </li>
                  )}

                  <div className="divider my-0"></div>

                  <li>
                    <Logout dropdown={true} />
                  </li>

                </ul>

              </div>
            ) : (
              <>
                <button
                  className="btn btn-sm bg-pink-500 text-white hover:bg-pink-700"
                  onClick={() =>
                    document
                      .getElementById("my_modal_3")
                      .showModal()
                  }
                >
                  Login
                </button>

                <Login />
              </>
            )}

          </div>

        </div>

        {/* Mobile Navigation */}

        {menuOpen && (
          <ul className="md:hidden bg-base-100 dark:bg-slate-900 rounded-lg mt-2 p-4 space-y-3 shadow">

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

            {/* Theme inside mobile menu */}

            <li>
              <button
                onClick={() =>
                  setTheme(
                    theme === "dark"
                      ? "light"
                      : "dark"
                  )
                }
              >
                {theme === "dark"
                  ? "🌞 Light Mode"
                  : "🌙 Dark Mode"}
              </button>
            </li>

          </ul>
        )}

      </div>
    </div>
  );
}

export default Navbar;