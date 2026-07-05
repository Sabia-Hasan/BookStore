import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-slate-100 dark:bg-slate-900 dark:text-white mt-16 border-t">

      <div className="max-w-screen-2xl container mx-auto px-4 md:px-20 py-12">

        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">

          {/* Brand */}
          <div>
            <h2 className="text-3xl font-bold text-pink-500">
              BookStore
            </h2>

            <p className="mt-4 text-gray-600 dark:text-gray-300 text-sm leading-6">
              Discover books, learn new skills, and grow every day with our curated collection of free and premium books.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">
              Quick Links
            </h3>

            <ul className="space-y-2 text-sm">

              <li>
                <Link
                  to="/"
                  className="hover:text-pink-500"
                  onClick={() =>
                    window.scrollTo({
                      top: 0,
                      behavior: "smooth",
                    })
                  }
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/"
                  className="hover:text-pink-500"
                  onClick={() =>
                    window.scrollTo({
                      top: 0,
                      behavior: "smooth",
                    })
                  }
                >
                  Courses
                </Link>
              </li>
              <li>
                <Link
                  to="/"
                  className="hover:text-pink-500"
                  onClick={() =>
                    window.scrollTo({
                      top: 0,
                      behavior: "smooth",
                    })
                  }
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  to="/"
                  className="hover:text-pink-500"
                  onClick={() =>
                    window.scrollTo({
                      top: 0,
                      behavior: "smooth",
                    })
                  }
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Account */}
          <div>
            <h3 className="font-semibold text-lg mb-4">
              Account
            </h3>

            <ul className="space-y-2 text-sm">

              <li>
                <Link to="/signup" className="hover:text-pink-500">
                  Signup
                </Link>
              </li>

              <li>
                <button
                  onClick={() =>
                    document.getElementById("my_modal_3").showModal()
                  }
                  className="hover:text-pink-500"
                >
                  Login
                </button>
              </li>

            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-lg mb-4">
              Connect
            </h3>

            <p className="text-sm text-gray-600 dark:text-gray-300">
              support@bookstore.com
            </p>

            <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">
              India
            </p>

            <div className="flex gap-4 mt-4 text-xl">

              <a href="#" className="hover:text-pink-500">
                🌐
              </a>

              <a href="#" className="hover:text-pink-500">
                📷
              </a>

              <a href="#" className="hover:text-pink-500">
                💼
              </a>

            </div>
          </div>

        </div>

        {/* Bottom */}
        <div className="border-t mt-10 pt-6 text-center text-sm text-gray-500 dark:text-gray-400">
          © 2026 BookStore. All rights reserved.
        </div>

      </div>
    </footer>
  );
}

export default Footer;