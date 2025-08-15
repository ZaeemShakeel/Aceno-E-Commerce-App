import React from "react";
import product1 from "../assets/products/product1.jpg";
import product2 from "../assets/products/product2.jpg";
import product3 from "../assets/products/product3.jpg";
import product4 from "../assets/products/product4.jpg";
import product5 from "../assets/products/product5.jpg";
import product6 from "../assets/products/product6.jpg";

function Categories() {
  const proData = [
    { image: product1 },
    { image: product2 },
    { image: product3 },
    { image: product4 },
    { image: product5 },
    { image: product6 },
  ];

  return (
    <section className="px-4 sm:px-8 lg:px-16 py-10">
      <p className="font-light text-lg text-center mb-2">
        #acenothebestcollections
      </p>
      <h1 className="font-bold text-3xl sm:text-4xl text-center">
        Aceno on Instagram
      </h1>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 mt-8">
        {proData.map((item, index) => (
          <img
            key={index}
            src={item.image}
            alt={`Product ${index + 1}`}
            className="object-cover w-full aspect-square rounded-2xl hover:scale-105 transition-transform duration-300 shadow-md shadow-gray-300"
          />
        ))}
      </div>
    </section>
  );
}

export default Categories;
