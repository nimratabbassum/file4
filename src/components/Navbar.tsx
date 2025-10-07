"use client";
import React from "react";
import Link from "next/link";

const Navbar = () => {
  return (
    <header className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg">
      <nav className="flex justify-between items-center px-6 py-4">
        <h1 className="text-2xl font-bold">NextSite</h1>
        <div className="space-x-6 text-lg">
          <Link href="/" className="hover:text-gray-200">Home</Link>
          <Link href="/about" className="hover:text-gray-200">About</Link>
          <Link href="/contact" className="hover:text-gray-200">Contact</Link>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
