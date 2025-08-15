import React from "react";
import mainBanner from "../assets/mainBanner.jpg";

function Banner() {
  return (
    <div className="relative">
      <img src={mainBanner} alt="banner" className="my-10" />
      <p className="font-bold text-7xl absolute top-1/2 -translate-x-1/2 left-1/2 -translate-y-1/2 bg-gradient-to-r from-white to-green-700 inline-block text-transparent bg-clip-text cursor-pointer animate-pulse">
        Explore Varieties
      </p>
    </div>
  );
}

export default Banner;
