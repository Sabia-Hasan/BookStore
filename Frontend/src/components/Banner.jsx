import React from "react";

function Banner() {
  const banner = "/Banner.png";

  return (
    <div className="max-w-screen-2xl container mx-auto px-4 md:px-20 mt-24 md:mt-32">

      <div className="flex flex-col-reverse md:flex-row items-center gap-10">

        {/* LEFT */}
        <div className="w-full md:w-1/2 space-y-6">

          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            Discover Your Next
            <span className="text-pink-500"> Favorite Book</span>
          </h1>

          <p className="text-lg text-gray-600 dark:text-gray-300">
            Explore thousands of books across fantasy, programming,
            academics, self-help and more. Learn something new every day.
          </p>

        </div>

        {/* RIGHT */}
        <div className="w-full md:w-1/2">
          <img
            src={banner}
            alt="Banner"
            className="w-full max-w-xl mx-auto"
          />
        </div>

      </div>
    </div>
  );
}

export default Banner;