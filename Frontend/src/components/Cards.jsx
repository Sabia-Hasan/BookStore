import { useNavigate } from "react-router-dom";
import { useWishlist } from "../context/WishlistProvider";
import toast from "react-hot-toast";
import React from "react";
import { useCart } from "../context/CartProvider";

function Cards({ item }) {
  const navigate = useNavigate();

  const { addToCart } = useCart();

  const { wishlist, addToWishlist } = useWishlist();

  const isWishlisted = wishlist.find(
    (book) => book._id === item._id
  );

  const handleWishlist = () => {
    addToWishlist(item);

    if (isWishlisted) {
      toast.success("Removed from wishlist");
    } else {
      toast.success("Added to wishlist");
    }
  };

  const handleCart = () => {
    console.log(item);
    addToCart(item);
    toast.success("Added to cart");
  };
  return (
    <div className="card bg-white dark:bg-slate-800 shadow-xl hover:scale-105 duration-200">
      <figure>
        <img
          src={item.image}
          alt={item.title}
          className="h-52 w-full object-cover"
          onError={(e) => {
            e.target.src =
              "https://via.placeholder.com/300x200?text=No+Image";
          }}
        />
      </figure>

      <div className="card-body">
        <div className="flex justify-end">

          <button
            onClick={handleWishlist}
            className="text-2xl"
          >
            {isWishlisted ? "❤️" : "🤍"}
          </button>

        </div>
        <h2 className="card-title text-gray-900 dark:text-white">{item.title}</h2>

        <p className="text-sm text-gray-600 dark:text-gray-300">
          by {item.author}
        </p>

        <div className="badge badge-secondary">
          {item.category}
        </div>

        <p className="text-gray-700 dark:text-gray-300">
  {item.description}
</p>

        <div className="flex justify-between items-center mt-4">
          <span className="font-bold text-gray-900 dark:text-white">
            {item.price === 0 ? "Free" : `₹${item.price}`}
          </span>

          <div className="flex gap-2">


            <button
              onClick={() =>
                navigate(`/book/${item._id}/read`)
              }
              className="btn btn-sm bg-green-500 text-white"
            >
              Read Book
            </button>


            <button
              onClick={handleCart}
              className="btn btn-sm bg-pink-500 text-white hover:bg-pink-700"
            >
              Cart
            </button>

          </div>
        </div>
      </div>
    </div>
  );
}

export default Cards;