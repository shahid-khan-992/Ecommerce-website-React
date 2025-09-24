import React from "react";

const Wishlisht = ({ activePanel, closePanel, wishlist }) => {
  return (
    <div
      className={`flex flex-col justify-between gap-5 bg-zinc-200 fixed top-0 right-0 bottom-0 left-auto w-[400px] z-40 border-l border-zinc-300 py-7 transform duration-300
    ${activePanel === "whishlist" ? "translate-x-0" : "translate-x-full"}`}
    >
      {/* HEADING */}
      <div className="px-8">
        <h3 className="text-3xl font-bold text-zinc-800 text-center">
          Your Whishlist
        </h3>
      </div>

      {/* CART ITEMS */}
      <div className="flex-1">
        {wishlist.length === 0 ? (
          <p className="text-center text-zinc-600">Product not found</p>
        ) : (
          wishlist.map((wishItems, index) => (
            <div
              key={index}
              className={`flex items-center gap-3 px-4 py-1 border-y border-zinc-300 ${
                index % 2 === 0 ? "bg-blue-50" : "bg-white"
              }`}
            >
              {/* CART IMAGE */}
              <div className="w-20 h-20">
                <img
                  src={wishItems.image}
                  alt="img"
                  className="w-full h-full object-contain"
                />
              </div>

              {/* PRODUCT DETAIL */}
              <div className="flex-1">
                <div className="flex justify-between">
                  <h4 className="font-semibold text-zinc-800 text-lg">
                    {wishItems.name}
                  </h4>
                  <p>Date</p>
                </div>

                {/* PRICE INC DEC */}
                <div className="flex justify-between items-center">
                  <div className="space-x-2">
                    {wishItems.onSale && (
                      <span className="text-zinc-500 font-semibold text-md line-through">
                        ${wishItems.oldPrice}
                      </span>
                    )}
                    <span>${wishItems.price}</span>
                  </div>
                  <button className="bg-blue-600 active:bg-blue-700 text-white text-sm px-5 py-2 rounded-full">
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* BUTTONS */}
      <div className="flex gap-x-2 px-8">
        <button
          className="bg-blue-600 text-white flex-1 h-[6vh] active:bg-blue-700"
          onClick={closePanel}
        >
          Close
        </button>
        <button className="bg-blue-600 text-white flex-1 h-[6vh] active:bg-blue-700">
          Checkout
        </button>
      </div>
    </div>
  );
};

export default Wishlisht;
