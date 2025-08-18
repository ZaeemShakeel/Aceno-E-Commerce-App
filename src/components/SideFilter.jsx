import React, { useState } from "react";
import { useDispatch } from "react-redux";
import {
  sortLowToHigh,
  sortHighToLow,
  filterByPriceRange,
  filterBySearch,
} from "../features/productSlice.js";

function SideFilter() {
  const dispatch = useDispatch();
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  const handleFilter = () => {
    dispatch(
      filterByPriceRange({
        min: Number(minPrice) || 0,
        max: Number(maxPrice) || Infinity,
      })
    );
  };
  return (
    <div className="p-5 bg-gray-200 rounded-2xl h-auto lg:sticky ml-5 flex flex-col justify-evenly items-center">
      <h1 className="font-bold text-2xl my-5">Sort By Search</h1>
      <input
        type="text"
        placeholder="Search Products!"
        onChange={(e) => dispatch(filterBySearch(e.target.value))}
        className="bg-white rounded-lg p-2"
      />

      <h1 className="font-bold text-2xl my-5">Sort By Price</h1>
      <div className="flex justify-evenly items-center">
        <input
          onChange={(e) => setMinPrice(e.target.value)}
          type="text"
          placeholder="$0"
          className="bg-white w-1/3 rounded-lg p-2"
        />
        <span className="p-2">to</span>
        <input
          onChange={(e) => setMaxPrice(e.target.value)}
          type="text"
          placeholder="$1000"
          className="bg-white w-1/3 rounded-lg p-2"
        />
        <button
          onClick={handleFilter}
          className="w-1/3 ml-2 bg-black text-white hover:bg-white hover:outline hover:text-black px-4 py-2 rounded-lg cursor-pointer transition-all duration-200"
        >
          Check
        </button>
      </div>

      <div className="flex justify-between items-center mt-5">
        <button
          onClick={() => dispatch(sortLowToHigh())}
          className="relative inline-flex items-center justify-center p-0.5 mb-2 me-2 overflow-hidden text-sm font-medium text-gray-900 rounded-lg group bg-gradient-to-br from-cyan-500 to-blue-500 group-hover:from-cyan-500 group-hover:to-blue-500 hover:text-white dark:text-white focus:ring-4 focus:outline-none focus:ring-cyan-200 dark:focus:ring-cyan-800 cursor-pointer"
        >
          <span className="relative px-5 py-2.5 transition-all ease-in duration-75 bg-white dark:bg-gray-900 rounded-md group-hover:bg-transparent group-hover:dark:bg-transparent">
            Low to High
          </span>
        </button>
        <button
          onClick={() => dispatch(sortHighToLow())}
          className="relative inline-flex items-center justify-center p-0.5 mb-2 me-2 overflow-hidden text-sm font-medium text-gray-900 rounded-lg group bg-gradient-to-br from-pink-500 to-orange-400 group-hover:from-pink-500 group-hover:to-orange-400 hover:text-white dark:text-white focus:ring-4 focus:outline-none focus:ring-pink-200 dark:focus:ring-pink-800 cursor-pointer"
        >
          <span className="relative px-5 py-2.5 transition-all ease-in duration-75 bg-white dark:bg-gray-900 rounded-md group-hover:bg-transparent group-hover:dark:bg-transparent">
            High to Low
          </span>
        </button>
      </div>
    </div>
  );
}

export default SideFilter;
