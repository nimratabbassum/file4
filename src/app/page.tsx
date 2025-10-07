import React from "react";

const Home = () => {
  return (
    <section className="text-center mt-10">
      <h1 className="text-5xl font-bold text-indigo-700 mb-4">Welcome!</h1>
      <p className="text-lg text-gray-700 max-w-xl mx-auto">
        This is a simple and modern website built with Next.js and Tailwind CSS.
        Navigate through the pages to learn more about us and get in touch.
      </p>
      <div className="mt-8">
        <img
          src="/hero-image.jpg"
          alt="Welcome image"
          className="mx-auto rounded-xl shadow-xl w-80"
        />
      </div>
    </section>
  );
};

export default Home;
