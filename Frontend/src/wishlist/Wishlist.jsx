import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useWishlist } from "../context/WishlistProvider";

function Wishlist() {
  const { wishlist, removeFromWishlist } = useWishlist();

  return (
    <>
      <Navbar />

      <div className="max-w-screen-xl mx-auto px-4 md:px-10 pt-28 min-h-screen">

        <h1 className="text-3xl font-bold mb-8">
          My Wishlist ❤️
        </h1>

        {wishlist.length === 0 ? (
          <div className="text-center text-xl mt-20">
            Wishlist is empty 💔
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

            {wishlist.map((item) => (
              <div
                key={item._id}
                className="card bg-base-100 shadow-xl"
              >
                <figure>
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-56 w-full object-cover"
                  />
                </figure>

                <div className="card-body">

                  <h2 className="card-title">
                    {item.title}
                  </h2>

                  <p className="text-gray-500">
                    by {item.author}
                  </p>

                  <div className="badge badge-secondary">
                    {item.category}
                  </div>

                  <p className="mt-2">
                    ₹{item.price}
                  </p>

                  <button
                    onClick={() =>
                      removeFromWishlist(item._id)
                    }
                    className="btn btn-error text-white mt-4"
                  >
                    Remove
                  </button>

                </div>
              </div>
            ))}

          </div>
        )}
      </div>

      <Footer />
    </>
  );
}

export default Wishlist;