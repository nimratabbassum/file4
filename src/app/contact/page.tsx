import React from "react";

const Contact = () => {
  return (
    <section className="max-w-md mx-auto mt-10 bg-white p-6 rounded-xl shadow-md">
      <h2 className="text-3xl font-semibold text-indigo-700 text-center mb-4">
        Get in Touch
      </h2>
      <form className="space-y-4">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full border border-gray-300 p-2 rounded focus:ring-2 focus:ring-indigo-400"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full border border-gray-300 p-2 rounded focus:ring-2 focus:ring-indigo-400"
        />
        <textarea
          placeholder="Your Message"
          rows={4}
          className="w-full border border-gray-300 p-2 rounded focus:ring-2 focus:ring-indigo-400"
        ></textarea>
        <button
          type="submit"
          className="bg-indigo-600 text-white py-2 px-4 rounded hover:bg-indigo-700 w-full"
        >
          Send Message
        </button>
      </form>
    </section>
  );
};

export default Contact;
