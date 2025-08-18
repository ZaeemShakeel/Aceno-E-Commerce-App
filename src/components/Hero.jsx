import React from "react";
import heromain from "../assets/Hero Data/heromain.png";
import hero1 from "../assets/Hero Data/hero1.jpg";
import hero2 from "../assets/Hero Data/hero2.jpg";
import banner from "../assets/Hero Data/banner.png";

function Hero() {
  return (
    <div className="flex flex-col lg:flex-row p-4 md:p-8 gap-4 md:gap-8">
      <img
        src={heromain}
        alt="clothe picture"
        className="w-full lg:w-1/2 h-64 md:h-[500px] lg:h-[800px] object-cover rounded-2xl"
      />

      <div className="w-full lg:w-1/2 flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row gap-4 h-64 md:h-[250px] lg:h-1/2">
          <img
            src={hero1}
            alt="banner"
            className="w-full sm:w-1/2 h-full object-cover rounded-2xl"
          />
          <img
            src={hero2}
            alt="banner"
            className="w-full sm:w-1/2 h-full object-cover rounded-2xl"
          />
        </div>

        <img
          src={banner}
          alt="banner"
          className="w-full h-64 md:h-[250px] lg:h-1/2 object-cover rounded-2xl"
        />
      </div>
    </div>
  );
}

export default Hero;
