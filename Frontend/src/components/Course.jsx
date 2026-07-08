import React, { useEffect, useState } from "react";
import axios from "axios";
import Cards from "./Cards";

function Course() {
  const [books, setBooks] = useState([]);
  const [filteredBooks, setFilteredBooks] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [search, setSearch] = useState("");

  const categories = [
    "All",
    "Fantasy",
    "Horror",
    "Academics",
    "Programming",
    "Self Help",
    "Finance",
    "Romance",
    "Mystery",
    "Thriller"
  ];

  useEffect(() => {
  fetchBooks();
}, []); 

  useEffect(() => {
  filterBooks();
}, [books, search, selectedCategory]);

  const fetchBooks = async () => {
  try {
    const res = await axios.get(
      //"http://localhost:4001/book"
      `${import.meta.env.VITE_API_URL}/book`
    );

    setBooks(res.data);
  } catch (error) {
    console.log(error);
  }
};

  const filterBooks = () => {
  let filtered = books;

  if (selectedCategory !== "All") {
    filtered = filtered.filter(
      (book) =>
        book.category.toLowerCase() ===
        selectedCategory.toLowerCase()
    );
  }

  if (search.trim()) {
    const value = search.toLowerCase();

    filtered = filtered.filter((book) => {
      return (
        book.title.toLowerCase().includes(value) ||
        book.author.toLowerCase().includes(value) ||
        book.category.toLowerCase().includes(value)
      );
    });
  }

  setFilteredBooks(filtered);
};

  return (
    <div className="max-w-screen-2xl container mx-auto px-4 md:px-20 mt-24">

      <h1 className="text-4xl font-bold text-center mb-8">
         Books
      </h1>

      {/* Search */}
      <div className="flex justify-center mb-8">
        <input
  type="text"
  placeholder="Search books..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
  className="
    w-full
    md:w-[500px]
    px-4
    py-3
    rounded-lg
    border
    border-gray-300
    bg-white
    text-black
    placeholder:text-gray-500
    dark:bg-slate-800
    dark:border-slate-600
    dark:text-white
    dark:placeholder:text-gray-400
    outline-none
    focus:ring-2
    focus:ring-pink-500
  "
/>
      </div>

      {/* Categories */}
      <div className="flex flex-wrap gap-3 justify-center mb-10">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className="px-4 py-2 bg-pink-500 text-white rounded-md hover:bg-pink-700"
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Books */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {filteredBooks.map((item) => (
          <Cards key={item._id} item={item} />
        ))}
      </div>

    </div>
  );
}

export default Course;