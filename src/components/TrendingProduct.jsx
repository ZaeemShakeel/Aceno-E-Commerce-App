import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchProducts,
  selectProducts,
  selectLoading,
  selectError,
} from "../features/productSlice.js";

function TrendingProduct({ title, para }) {
  const dispatch = useDispatch();
  const products = useSelector(selectProducts);
  const loading = useSelector(selectLoading);
  const error = useSelector(selectError);

  useEffect(() => {
    if (!products || products.length === 0) dispatch(fetchProducts());
  }, [dispatch]);

  return (
    <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <h1 className="font-bold text-2xl sm:text-3xl md:text-4xl text-center mt-8">
        {title}
      </h1>
      <p className="font-light text-base sm:text-lg text-center max-w-2xl mx-auto mt-2">
        {para}
      </p>

      {loading && (
        <p className="text-center mt-6 text-gray-500">Loading products...</p>
      )}
      {error && (
        <p className="text-center mt-6 text-red-600 font-medium">
          Error: {error}
        </p>
      )}
      {!loading && !error && products?.length === 0 && (
        <p className="text-center mt-6 text-gray-500">No products found.</p>
      )}

      <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-8">
        {products?.map((product) => (
          <article
            key={product.id}
            className="bg-white border border-gray-200 rounded-lg shadow-sm flex flex-col hover:shadow-md transition-shadow duration-200"
          >
            <div className="p-4 flex items-center justify-center bg-gray-50">
              <img
                src={product.image}
                alt={product.title}
                className="h-40 sm:h-48 object-contain"
              />
            </div>

            <div className="px-4 sm:px-5 pb-5 flex flex-col flex-grow">
              <h5 className="text-base sm:text-lg font-semibold text-gray-900 truncate">
                {product.title}
              </h5>
              <p className="text-sm text-gray-600 mt-1 line-clamp-2">
                {product.description}
              </p>

              <div className="flex items-center mt-3 mb-4">
                <svg
                  className="w-4 h-4 text-yellow-300"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="currentColor"
                  viewBox="0 0 22 20"
                >
                  <path d="M20.924 7.625a1.523 1.523 0 0 0-1.238-1.044l-5.051-.734-2.259-4.577a1.534 1.534 0 0 0-2.752 0L7.365 5.847l-5.051.734A1.535 1.535 0 0 0 1.463 9.2l3.656 3.563-.863 5.031a1.532 1.532 0 0 0 2.226 1.616L11 17.033l4.518 2.375a1.534 1.534 0 0 0 2.226-1.617l-.863-5.03L20.537 9.2a1.523 1.523 0 0 0 .387-1.575Z" />
                </svg>
                <span className="ml-2 text-sm font-medium text-gray-600">
                  {product.rating?.rate ?? "-"}
                </span>
              </div>

              <div className="mt-auto flex items-center justify-between">
                <span className="text-lg sm:text-xl md:text-xl lg:text-lg xl:text-2xl font-bold text-gray-900">
                  ${product.price}
                </span>{" "}
                <button
                  onClick={() => console.log("Add to cart:", product.id)}
                  className="text-white bg-gray-900 hover:bg-white hover:text-black hover:outline p-2 rounded-lg text-sm sm:text-base transition-colors cursor-pointer"
                >
                  <i className="fa-solid fa-cart-shopping text-lg"></i>
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default TrendingProduct;
