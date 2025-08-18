import React from "react";
import logo from "../assets/logo.svg";
import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="flex flex-wrap justify-between items-center py-4 px-6 md:px-10 mt-5">
      <nav className="w-full md:w-1/3 flex justify-center md:justify-start gap-6 items-center text-sm md:text-base mb-4 md:mb-0">
        <Link to="/" className="hover:text-gray-600">
          Home
        </Link>
        <Link to="/products" className="hover:text-gray-600">
          Products
        </Link>
        <Link className="hover:text-gray-600">About Us</Link>
      </nav>

      <div className="w-full md:w-auto flex justify-center mb-4 md:mb-0">
        <img src={logo} alt="logo" className="h-8 md:h-8" />
      </div>

      <div className="w-full md:w-1/3 flex justify-center md:justify-end gap-6 items-center text-lg">
        <i className="fa-solid fa-magnifying-glass cursor-pointer"></i>
        <i className="fa-regular fa-circle-user cursor-pointer"></i>
        <i className="fa-solid fa-cart-shopping cursor-pointer"></i>
      </div>
    </header>
  );
}

export default Header;
