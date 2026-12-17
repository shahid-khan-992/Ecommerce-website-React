import React, { useState } from "react";
import { FaHeart } from "react-icons/fa";
import db from "../../../db.json";

// Products come from db.json, bundled at build time, so the live site needs no server.
// Image paths get the site's base path (/Ecommerce-website-React/ on GitHub Pages).
const products = db.products.map((item) => ({
  ...item,
  image: import.meta.env.BASE_URL + item.image.replace(/^\//, ""),
}));

const Products = ({ searchTerm, addToCart, addToWishlist }) => {
  const categories = [
    "All",
    "Mens",
    "Womens",
    "Kids",
    "New Arrivals",
    "On Sale",
  ];
  const [activeTab, setActiveTab] = useState("All");

  const filteredItems = products.filter((item) => {
    const matchesCategory =
      activeTab === "All" ||
      (activeTab === "New Arrivals" && item.newArrivals) ||
      (activeTab === "On Sale" && item.onSale) ||
      activeTab === item.category;

    const matchesSearch = item.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="product-section">
      <div className="max-w-[1200px] px-12 mx-auto py-10">
        {/* TABS */}
        <div className="flex gap-3 justify-center items-center mt-8 flex-wrap">
          {categories.map((curElem) => {
            return (
              <button
                key={curElem}
                onClick={() => setActiveTab(curElem)}
                className={`px-8 py-2 rounded-full text-md transition ${
                  activeTab === curElem
                    ? "bg-blue-600 text-white"
                    : "bg-zinc-200 text-zinc-900"
                }`}
              >
                {curElem}
              </button>
            );
          })}
        </div>

        {/* PRODUCT LIST */}
        <div className="grid grid-cols-4 gap-8 mt-10">
          {/* CARD */}
          {filteredItems.length === 0 ? (
            <p className="text-center text-zinc-500 col-span-full text-xl font-medium">
              Product not found
            </p>
          ) : (
            filteredItems.map((curElem) => {
              return (
                <div
                  key={curElem.id}
                  className="bg-zinc-200 p-4 border border-zinc-300 rounded-md"
                >
                  {/* Top Bar */}
                  <div className="flex justify-between items-center">
                    <button className="text-2xl text-zinc-300" onClick={()=>addToWishlist(curElem)}>
                      <FaHeart />
                    </button>
                    <div>
                      {(curElem.onSale || curElem.newArrivals) && (
                        <span
                          className={`px-3 py-1 text-white rounded ${
                            curElem.onSale ? "bg-red-600" : "bg-green-600"
                          }`}
                        >
                          {curElem.onSale ? "Sale" : "New"}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Image */}
                  <div className="w-full h-[25vh]">
                    <img
                      src={curElem.image}
                      alt={curElem.name}
                      className="w-full h-full object-contain"
                    />
                  </div>

                  {/* Info */}
                  <div className="text-center mt-3">
                    <h3 className="text-[1.1rem] font-semibold">
                      {curElem.name}
                    </h3>
                    <div className="my-2">
                      {curElem.onSale && (
                        <span className="text-zinc-500 font-semibold text-md line-through mr-6">
                          ${curElem.oldPrice}
                        </span>
                      )}
                      <span className="text-red-600 font-semibold text-md">
                        ${curElem.price}
                      </span>
                    </div>
                    <button className="bg-blue-600 text-white text-md py-2 w-full rounded-md active:bg-blue-700"
                        onClick={()=>addToCart(curElem)}>
                        Add to Cart
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
};

export default Products;
