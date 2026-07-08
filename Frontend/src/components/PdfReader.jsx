import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, Link } from "react-router-dom";

function PdfReader() {
  const { id } = useParams();

  const [book, setBook] = useState(null);

  useEffect(() => {
    fetchBook();
  }, []);

  const fetchBook = async () => {
    try {
      const res = await axios.get(
        //`http://localhost:4001/book/${id}`
        `${import.meta.env.VITE_API_URL}/book/${id}`
      );

      setBook(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  if (!book) {
    return (
      <div className="text-center mt-20">
        <h2 className="text-2xl font-bold">
          Loading Book...
        </h2>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto mt-20 px-5">

      <div className="flex justify-between items-center mb-6">

        <div>
          <h1 className="text-4xl font-bold">
            {book.title}
          </h1>

          <p className="text-gray-500">
            by {book.author}
          </p>
        </div>

        <Link
          to="/course"
          className="btn btn-outline"
        >
          ← Back
        </Link>

      </div>

      <div
        className="rounded-xl overflow-hidden shadow-xl border"
        style={{ height: "85vh" }}
      >

        <iframe
          title={book.title}
          src={book.pdfUrl}
          width="100%"
          height="100%"
          style={{ border: "none" }}
        />

      </div>

    </div>
  );
}

export default PdfReader;