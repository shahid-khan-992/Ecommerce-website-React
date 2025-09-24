import React from "react";
import { FaMinus, FaPlus, FaTrash } from "react-icons/fa";

const Cart = ({ activePanel, closePanel, cart, removeItems, quantityInc, quantityDec, subTotal, shippingFee, orderTotal, setOrderSummary }) => {
  return (
    <div
      className={`flex flex-col justify-between gap-5 bg-zinc-200 fixed top-0 right-0 bottom-0 left-auto w-[400px] z-40 border-l border-zinc-300 py-7 transform duration-300
    ${activePanel === "cart" ? "translate-x-0" : "translate-x-full"}`}
    >
      {/* HEADING */}
      <div className="px-8">
        <h3 className="text-3xl font-bold text-zinc-800 text-center">
          Your Cart
        </h3>
      </div>

      {/* CART ITEMS */}
      <div className="flex-1 overflow-y-auto scroll">
        {cart.length === 0 ? (
          <p className="text-center text-zinc-500">Your Cart Is Empty</p>
        ) : (
          cart.map((cartItems, index) => {
            return (
              <div
                key={cartItems.id}
                className={`flex items-center gap-3 px-4 py-1 border-y-1 border-zinc-300 ${
                  index % 2 === 0 ? "bg-blue-50" : "bg-white"
                }`}
              >
                {/* CART IMAGE */}
                <div className="w-20 h-20">
                  <img
                    src={cartItems.image}
                    alt="img"
                    className="w-full h-full object-contain"
                  />
                </div>

                {/* PRODUCT DETAIL */}
                <div className="flex-1">
                  <div className="flex justify-between">
                    <h4 className="font-semibold text-zinc-800 text-lg">
                      {cartItems.name}
                    </h4>
                    <button
                      className="w-7 h-7 bg-red-600 rounded-full text-white text-sm flex justify-center items-center mr-[14px]"
                      onClick={() => removeItems(cartItems)}
                    >
                      <FaTrash />
                    </button>
                  </div>

                  {/* PRICE INC DEC */}
                  <div className="flex justify-between">
                    <div className="my-1">
                      {cartItems.onSale && (
                        <span className="text-zinc-500 font-semibold text-md line-through mr-3">
                          ${cartItems.oldPrice}
                        </span>
                      )}
                      <span className="text-red-600 font-semibold text-md">
                        ${cartItems.price}
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      <button className="w-5 h-5 bg-blue-600 rounded-full text-white text-[12px] flex justify-center items-center active:bg-blue-700"
                      onClick={()=>quantityDec(cartItems)}>
                        <FaMinus />
                      </button>
                      <span>{cartItems.quantity}</span>
                      <button className="w-5 h-5 bg-blue-600 rounded-full text-white text-[12px] flex justify-center items-center active:bg-blue-700"
                      onClick={()=>quantityInc(cartItems)}>
                        <FaPlus />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* CART TOTAL */}
      <div className="px-8 border-y border-zinc-300">
        <div className="flex justify-between pt-2">
          <span className="text-zinc-800">Subtotal</span>
          <span className="text-zinc-800">${subTotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between py-2">
          <span className="text-zinc-800">Shipping & Handling</span>
          <span className="text-zinc-800">${shippingFee.toFixed(2)}</span>
        </div>
        <div className="flex justify-between pb-2 border-t border-zinc-300">
          <span className="text-blue-600 text-lg font-bold">Order Total</span>
          <span className="text-blue-600 text-lg font-bold">${orderTotal.toFixed(2)}</span>
        </div>
      </div>

      {/* BUTTONS */}
      <div className="flex gap-x-2 px-8">
        <button
          className="bg-red-700 text-white flex-1 h-[6vh] active:bg-blue-700"
          onClick={closePanel}
        >
          Close
        </button>
        <button className={` text-white flex-1 h-[6vh] active:bg-blue-700 
        ${cart.length === 0 ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600'}`}
        onClick={()=>setOrderSummary(true)}
        >
          Checkout
        </button>
      </div>
    </div>
  );
};

export default Cart;
