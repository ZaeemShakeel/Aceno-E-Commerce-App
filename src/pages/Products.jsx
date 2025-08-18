import React from "react";
import TrendingProduct from "../components/TrendingProduct";
import SideFilter from "../components/SideFilter";

function Products() {
  return (
    <div
      className="
        flex flex-col lg:flex-row 
        justify-center items-start 
        gap-5 w-full px-4
      "
    >
      <div className="w-full lg:w-1/3 lg:sticky lg:top-20 self-start mt-8">
        <SideFilter />
      </div>

      <div className="w-full lg:w-2/3">
        <TrendingProduct />
      </div>
    </div>
  );
}

export default Products;
