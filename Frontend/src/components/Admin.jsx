import { Link } from "react-router-dom";
import React, { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

function Admin() {
  const [formData, setFormData] = useState({
    title: "",
    author: "",
    category: "",
    price: "",
    description: "",
  });

  const [image, setImage] = useState(null);
  const [pdf, setPdf] = useState(null);
  const [loading, setLoading] = useState(false);

  const categories = [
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

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    if (!formData.title.trim()) {
      return toast.error("Book title is required");
    }

    if (!formData.author.trim()) {
      return toast.error("Author name is required");
    }

    if (!formData.category) {
      return toast.error("Please select a category");
    }

    if (!image) {
      return toast.error("Please select a book image");
    }

    if (!pdf) {
      return toast.error("Please select a PDF file");
    }

    if (Number(formData.price) < 0) {
      return toast.error("Price cannot be negative");
    }

    const data = new FormData();

    data.append("title", formData.title);
    data.append("author", formData.author);
    data.append("category", formData.category);
    data.append("price", formData.price);
    data.append("description", formData.description);

    data.append("image", image);
    data.append("pdf", pdf);

    try {
      setLoading(true);

      await axios.post(
        //"http://localhost:4001/book/add",
        `${import.meta.env.VITE_API_URL}/book/add`,
        data
      );

      setLoading(false);

      toast.success("Book Uploaded Successfully");

      setFormData({
        title: "",
        author: "",
        category: "",
        price: "",
        description: "",
      });

      setImage(null);
      setPdf(null);
    } catch (error) {
      console.log(error);

      setLoading(false);

      toast.error("Upload Failed");
    }
  };

  return (
    <div className="max-w-2xl mx-auto mt-24 p-6">

      <h1 className="text-3xl font-bold mb-6">
        Admin Upload Book
      </h1>

      <Link
    to="/admin/dashboard"
    className="btn btn-outline mb-4"
>
    ← Back to Dashboard
</Link>

      <form
        onSubmit={handleSubmit}
        className="space-y-4"
      >

        {/* Title */}
        <input
          type="text"
          name="title"
          placeholder="Book Title"
          value={formData.title}
          onChange={handleChange}
          className="input input-bordered w-full"
        />

        {/* Author */}
        <input
          type="text"
          name="author"
          placeholder="Author"
          value={formData.author}
          onChange={handleChange}
          className="input input-bordered w-full"
        />

        {/* Category */}
        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
          className="select select-bordered w-full"
          required
        >
          <option value="">
            Select Category
          </option>

          {categories.map((category) => (
            <option
              key={category}
              value={category}
            >
              {category}
            </option>
          ))}
        </select>

        {/* Price */}
        <input
          type="number"
          name="price"
          placeholder="Price"
          value={formData.price}
          onChange={handleChange}
          className="input input-bordered w-full"
        />

        <p className="text-sm text-gray-500">
          Enter 0 to make this book appear in the Free Books section.
        </p>

        {/* Description */}
        <textarea
          name="description"
          placeholder="Description"
          value={formData.description}
          onChange={handleChange}
          className="textarea textarea-bordered w-full"
        />

        {/* Image Upload */}
        <div>
          <p className="mb-2 font-semibold">
            Book Image
          </p>

          <input
            type="file"
            accept="image/*"
            onChange={(e) =>
              setImage(e.target.files[0])
            }
          />

          {image && (
            <img
              src={URL.createObjectURL(image)}
              alt="Preview"
              className="mt-3 h-40 rounded-lg border"
            />
          )}
        </div>

        {/* PDF Upload */}
        <div>
          <p className="mb-2 font-semibold">
            Book PDF
          </p>

          <input
            type="file"
            accept=".pdf"
            onChange={(e) =>
              setPdf(e.target.files[0])
            }
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="btn bg-pink-500 text-white"
        >
          {loading
            ? "Uploading..."
            : "Upload Book"}
        </button>

      </form>

    </div>
  );
}

export default Admin;