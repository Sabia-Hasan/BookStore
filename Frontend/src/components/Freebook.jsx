import React, { useEffect, useState } from "react";
import Slider from "react-slick";
import axios from "axios";
import Cards from "./Cards";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

function Freebook() {
  const [book, setBook] = useState([]);

  useEffect(() => {
    const getBook = async () => {
      try {
        //const res = await axios.get("http://localhost:4001/book/free");
        const res = await axios.get(
          `${import.meta.env.VITE_API_URL}/book/free`
        );            
        setBook(res.data);
      } catch (error) {
        console.log(error);
      }
    };

    getBook();
  }, []);

  const settings = {
    dots: true,
    infinite: false,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,

    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2
        }
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1
        }
      }
    ]
  };

  return (
    <div className="max-w-screen-2xl container mx-auto px-4 md:px-20 mt-20">

      {/* Heading */}
      <div className="text-center mb-10">

        <h1 className="text-4xl font-bold text-pink-500 mb-3">
          Free Books
        </h1>

        <p className="text-gray-600 dark:text-gray-300">
          Explore our top free books before signup.
        </p>

      </div>

      {/* Slider */}
      <Slider {...settings}>
        {book.map((item) => (
          <div key={item._id} className="px-3">
            <Cards item={item} />
          </div>
        ))}
      </Slider>

    </div>
  );
}

export default Freebook;