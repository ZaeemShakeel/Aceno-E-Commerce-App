import React from "react";
import Hero from "../components/Hero";
import TrendingProduct from "../components/TrendingProduct";
import Banner from "../components/Banner";
import Categories from "../components/Categories";

function Home() {
  return (
    <>
      <Hero />
      <TrendingProduct
        title="Trending Products"
        para="Here’s some of our most popular products people are in love with."
      />
      <Banner />
      <Categories />
    </>
  );
}

export default Home;
