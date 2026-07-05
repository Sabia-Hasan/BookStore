import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useCart } from "../context/CartProvider";

function Cart() {
  const {
    cart,
    removeFromCart,
    increaseQty,
    decreaseQty,
    totalPrice,
  } = useCart();

  return (
    <>
      <Navbar />

      <div className="max-w-screen-xl mx-auto px-4 md:px-10 pt-28 min-h-screen">

        <h1 className="text-3xl font-bold mb-8">
          Shopping Cart
        </h1>

        {cart.length === 0 ? (
          <div className="text-center text-xl mt-20">
            Cart is empty 🛒
          </div>
        ) : (
          <>
            <div className="space-y-6">
              {cart.map((item) => (
                <div
                  key={item._id}
                  className="flex flex-col md:flex-row gap-5 border p-4 rounded-xl shadow"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-32 h-32 object-cover rounded-lg"
                  />

                  <div className="flex-1">
                    <h2 className="text-xl font-bold">
                      {item.title}
                    </h2>

                    <p>{item.author}</p>

                    <p className="text-pink-500 font-semibold mt-2">
                      ₹{item.price}
                    </p>

                    <div className="flex items-center gap-3 mt-3">
                      <button
                        onClick={() => decreaseQty(item._id)}
                        className="btn btn-sm"
                      >
                        -
                      </button>

                      <span>{item.qty}</span>

                      <button
                        onClick={() => increaseQty(item._id)}
                        className="btn btn-sm"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-col justify-between">
                    <button
                      onClick={() => removeFromCart(item._id)}
                      className="btn btn-error btn-sm text-white"
                    >
                      Remove
                    </button>

                    <p className="font-bold mt-4">
                      ₹{item.price * item.qty}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 text-right">
              <h2 className="text-2xl font-bold">
                Total: ₹{totalPrice}
              </h2>

              <button className="btn bg-pink-500 text-white mt-4">
                Checkout
              </button>
            </div>
          </>
        )}
      </div>

      <Footer />
    </>
  );
}

export default Cart;