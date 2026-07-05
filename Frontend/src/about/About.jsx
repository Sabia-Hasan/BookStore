import React from "react";

function About() {
  return (
    <div className="min-h-screen px-6 py-24 bg-white dark:bg-slate-900 dark:text-white">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-5xl font-bold text-pink-500 mb-8">
          About BookStore
        </h1>

        <p className="text-lg leading-8 text-gray-700 dark:text-gray-300 mb-6">
          BookStore is an online platform where readers can discover
          books, courses, and educational resources.
        </p>

        <p className="text-lg leading-8 text-gray-700 dark:text-gray-300 mb-6">
          Our goal is to make learning affordable, modern, and accessible
          for everyone.
        </p>

        <p className="text-lg leading-8 text-gray-700 dark:text-gray-300">
          Browse categories, explore free books, and grow your knowledge.
        </p>
      </div>
    </div>
  );
}

export default About;