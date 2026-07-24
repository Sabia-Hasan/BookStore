import React from "react";

function Banner() {
  const banner = "/Banner.png";

  return (
    <div className="max-w-screen-2xl mx-auto px-4 md:px-20 mt-24 md:mt-32">

      <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-8 md:gap-12">

        {/* LEFT SECTION */}
        <div className="w-full md:w-1/2 text-center md:text-left space-y-6">

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight">
            Discover Your Next{" "}
            <span className="text-pink-500">
              Favorite Book
            </span>
          </h1>

          <p className="text-base sm:text-lg text-gray-600 dark:text-gray-300 max-w-xl mx-auto md:mx-0">
            Explore thousands of books across fantasy,
            programming, academics, self-help and more.
            Learn something new every day.
          </p>

        </div>

        {/* RIGHT SECTION */}
        <div className="w-full md:w-1/2 flex justify-center">

          <img
            src={banner}
            alt="Book Banner"
            className="
              w-72
              sm:w-80
              md:w-full
              max-w-md
              lg:max-w-xl
              object-contain
              drop-shadow-xl
              transition-transform
              duration-300
              hover:scale-105
            "
          />

        </div>

      </div>

    </div>
  );
}

export default Banner;