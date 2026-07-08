import React, {
  useEffect,
  useState,
} from "react";

import axios from "axios";
import toast from "react-hot-toast";
import { useParams } from "react-router-dom";

function EditBook() {

  const { id } = useParams();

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

  const [image, setImage] =
    useState(null);

  const [pdf, setPdf] =
    useState(null);

  const [formData, setFormData] =
    useState({
      title: "",
      author: "",
      category: "",
      price: "",
      description: "",
      image: "",
      pdfUrl: "",
    });

  useEffect(() => {
    fetchBook();
  }, []);

  const fetchBook = async () => {
    try {

      const res =
        await axios.get(
          //`http://localhost:4001/book/${id}`
          `${import.meta.env.VITE_API_URL}/book/${id}`
        );

      setFormData(res.data);

    } catch (error) {

      console.log(error);

      toast.error(
        "Failed to load book"
      );

    }
  };

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const data =
        new FormData();

      data.append(
        "title",
        formData.title
      );

      data.append(
        "author",
        formData.author
      );

      data.append(
        "category",
        formData.category
      );

      data.append(
        "price",
        formData.price
      );

      data.append(
        "description",
        formData.description
      );

      if (image) {
        data.append(
          "image",
          image
        );
      }

      if (pdf) {
        data.append(
          "pdf",
          pdf
        );
      }

      await axios.put(
        `${import.meta.env.VITE_API_URL}/book/${id}`,
        data
      );

      toast.success(
        "Book Updated Successfully"
      );

      fetchBook();

    } catch (error) {

      console.log(error);

      toast.error(
        "Update Failed"
      );

    }
  };

  return (
    <div className="max-w-2xl mx-auto mt-24 p-6">

      <h1 className="text-3xl font-bold mb-6">
        Edit Book
      </h1>

      <form
        onSubmit={handleSubmit}
        className="space-y-4"
      >

        <input
          type="text"
          name="title"
          placeholder="Book Title"
          value={formData.title}
          onChange={handleChange}
          className="input input-bordered w-full"
        />

        <input
          type="text"
          name="author"
          placeholder="Author"
          value={formData.author}
          onChange={handleChange}
          className="input input-bordered w-full"
        />

        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
          className="select select-bordered w-full"
        >
          {categories.map(
            (category) => (
              <option
                key={category}
                value={category}
              >
                {category}
              </option>
            )
          )}
        </select>

        <input
          type="number"
          name="price"
          placeholder="Price"
          value={formData.price}
          onChange={handleChange}
          className="input input-bordered w-full"
        />

        <textarea
          name="description"
          placeholder="Description"
          value={formData.description}
          onChange={handleChange}
          className="textarea textarea-bordered w-full"
        />

        {/* Current Image */}

        {formData.image && (
          <div>
            <p className="font-semibold">
              Current Cover
            </p>

            <img
              src={formData.image}
              alt="Book Cover"
              className="w-40 rounded mt-2"
            />
          </div>
        )}

        <div>
          <p className="font-semibold">
            Replace Image
          </p>

          <input
            type="file"
            accept="image/*"
            onChange={(e) =>
              setImage(
                e.target.files[0]
              )
            }
          />
        </div>

        {/* Current PDF */}

        {formData.pdfUrl && (
          <div>
            <p className="font-semibold">
              Current PDF
            </p>

            <a
              href={formData.pdfUrl}
              target="_blank"
              rel="noreferrer"
              className="text-blue-500 underline"
            >
              View Current PDF
            </a>
          </div>
        )}

        <div>
          <p className="font-semibold">
            Replace PDF
          </p>

          <input
            type="file"
            accept=".pdf"
            onChange={(e) =>
              setPdf(
                e.target.files[0]
              )
            }
          />
        </div>

        <button
          type="submit"
          className="btn bg-green-500 text-white"
        >
          Save Changes
        </button>

      </form>

    </div>
  );
}

export default EditBook;