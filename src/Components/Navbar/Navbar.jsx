import React, { useState } from "react";
import Logo from "../../assets/logo.png";
import { IoSearch } from "react-icons/io5";
import { FaHeart } from "react-icons/fa";
import { HiShoppingBag } from "react-icons/hi2";

const Navbar = ({
  handleScroll,
  setSearchTerm,
  isScrolled,
  handlePanel,
  totalItem,
}) => {
  return (
    <header
      className={`bg-white fixed top-0 left-0 right-0 z-30 ${
        isScrolled ? "shadow-lg" : ""
      }`}
    >
      <nav className="mx-w-[1200px] px-12 mx-auto h-[14vh] flex items-center justify-between">
        {/* LOGO */}
        <a href="#" className="flex w-14 h-14 bg-zinc-100 rounded-full p-2">
          <img src={Logo} alt="logo" className="w-full h-full object-contain" />
        </a>

        {/* NAV ACTIONS */}
        <div className="flex items-center gap-x-5">
          {/* SEARCHBAR */}
          <div className="flex items-center overflow-hidden p-1 rounded-full border-2 border-blue-600">
            <input
              type="text"
              name="search"
              id="search"
              placeholder="Search..."
              autoComplete="off"
              className="h-[4vh] pl-4 focus:outline-none"
              onFocus={handleScroll}
              onChange={(e) => setSearchTerm(e.target.value)}
            />

            <button className="flex justify-center items-center w-9 h-9 rounded-full bg-blue-600 text-white text-xl">
              <IoSearch />
            </button>
          </div>

          <button
            className="text-[1.5rem] text-zinc-800 relative"
            onClick={() => handlePanel("whishlist")}
          >
            <FaHeart />
            <span className="flex justify-center items-center bg-red-600 text-white w-5 h-5 rounded-full text-[10px] absolute top-3 right-2 border-2 border-white">
              1
            </span>
          </button>
          <button
            className="text-[1.5rem] text-zinc-800 relative"
            onClick={() => handlePanel("cart")}
          >
            <HiShoppingBag />
            {totalItem > 0 && (
              <span className="flex justify-center items-center bg-red-600 text-white w-5 h-5 rounded-full text-[10px] absolute top-3 right-3 border-2 border-white">
                {totalItem}
              </span>
            )}
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
