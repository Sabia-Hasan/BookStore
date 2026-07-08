import { Link } from "react-router-dom";
import React, { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

function AdminDashboard() {
    const [books, setBooks] = useState([]);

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

    useEffect(() => {
        fetchBooks();
    }, []);

    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            "Delete this book?"
        );

        if (!confirmDelete) return;

        try {
            await axios.delete(
                //`http://localhost:4001/book/${id}`
                `${import.meta.env.VITE_API_URL}/book/${id}`
            );

            toast.success("Book Deleted");

            fetchBooks();
        } catch (error) {
            console.log(error);
            toast.error("Delete Failed");
        }
    };

    const totalBooks = books.length;

    const freeBooks = books.filter(
        (book) => Number(book.price) === 0
    ).length;

    const paidBooks = books.filter(
        (book) => Number(book.price) > 0
    ).length;

    return (
        <div className="max-w-7xl mx-auto mt-24 p-6">

            <div className="flex justify-between items-center mb-8">

                <h1 className="text-4xl font-bold">
                    Admin Dashboard
                </h1>

                <Link
                    to="/admin"
                    className="btn bg-pink-500 text-white"
                >
                    + Upload New Book
                </Link>

            </div>
            {/* Stats */}

            <div className="grid md:grid-cols-3 gap-6 mb-10">

                <div className="bg-pink-500 text-white p-6 rounded-lg">
                    <h2 className="text-xl">Total Books</h2>
                    <p className="text-3xl font-bold">
                        {totalBooks}
                    </p>
                </div>

                <div className="bg-green-500 text-white p-6 rounded-lg">
                    <h2 className="text-xl">Free Books</h2>
                    <p className="text-3xl font-bold">
                        {freeBooks}
                    </p>
                </div>

                <div className="bg-blue-500 text-white p-6 rounded-lg">
                    <h2 className="text-xl">Paid Books</h2>
                    <p className="text-3xl font-bold">
                        {paidBooks}
                    </p>
                </div>

            </div>

            {/* Table */}

            <div className="overflow-x-auto">

                <table className="table w-full">

                    <thead>
                        <tr>
                            <th>Image</th>
                            <th>Title</th>
                            <th>Author</th>
                            <th>Category</th>
                            <th>Price</th>
                            <th>Action</th>
                        </tr>
                    </thead>

                    <tbody>

                        {books.map((book) => (
                            <tr key={book._id}>

                                <td>
                                    <img
                                        src={book.image}
                                        alt={book.title}
                                        className="w-16 h-16 object-cover rounded"
                                    />
                                </td>

                                <td>{book.title}</td>

                                <td>{book.author}</td>

                                <td>{book.category}</td>

                                <td>
                                    {book.price === 0
                                        ? "Free"
                                        : `₹${book.price}`}
                                </td>

                                <td className="space-x-2">

                                    <Link
                                        to={`/admin/books/${book._id}`}
                                        className="btn btn-sm btn-info"
                                    >
                                        Edit
                                    </Link>
                                    <button
                                        onClick={() =>
                                            handleDelete(book._id)
                                        }
                                        className="btn btn-sm btn-error"
                                    >
                                        Delete
                                    </button>

                                </td>

                            </tr>
                        ))}

                    </tbody>

                </table>

            </div>

        </div>
    );
}

export default AdminDashboard;