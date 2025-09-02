import { Link } from "react-router-dom";
import React, { useState } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const handleSearch = () => {
    alert(`Searching for: ${query}`);
    // you can navigate or call API here
  };
  return (
    <div>
      <div className="hidden md:flex  justify-around bg-gray-800  p-5 ">
        <Link
          to="/"
          className=" text-white text-2xl font-serif hover:text-blue-400"
        >
          Home
        </Link>
        <Link
          to="/products"
          className="text-white   text-2xl font-serif hover:text-blue-500 "
        >
          Products & Services
        </Link>
        <Link
          to="/about"
          className="text-white  text-2xl font-serif hover:text-blue-500"
        >
          About Us
        </Link>
        <Link
          to="/contact"
          className="text-white  text-2xl font-serif hover:text-blue-500"
        >
          Contact Us
        </Link>
        <div className="flex items-center space-x-10">
          <input
            type="text"
            placeholder="Search Products..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="px-2 py-1 rounded-md text-black bg-white font-serif"
          />
          <button
            onClick={handleSearch}
            className=" text-white font-serif bg-blue-500 hover:bg-blue-600  px-3 py-1 rounded-md"
          >
            Search
          </button>
        </div>
      </div>

      <div className="md:hidden">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 rounded-md hover:bg-gray-700 focus:outline-none"
        >
          {isOpen ? (
            <span className="text-2xl">&times;</span>
          ) : (
            <span className="text-2xl">&#9776;</span>
          )}
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden bg-gray-700 px-4 pb-4 space-y-2">
          <Link to="/products" className="text-white font-serif block hover:text-blue-500">
            Products & Services
          </Link>
          <Link to="/about" className="text-white font-serif block hover:text-blue-400">
            About Us
          </Link>
          <Link to="/contact" className="text-white font-serif block hover:text-blue-400">
            Contact Us
          </Link>

          {/* Search Bar in Mobile */}
          <div className="flex items-center space-x-2 mt-2">
            <input
              type="text"
              placeholder="Search..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="px-2 py-1 rounded-md bg-white text-black w-full  font-serif"
            />
            <button
              onClick={handleSearch}
              className="bg-blue-500 hover:bg-blue-600 px-3 py-1 rounded-md text-white font-serif"
            >
              Search
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Navbar;
