// pages/CartPage.jsx
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  useGetCartQuery,
  useUpdateCartItemMutation,
  useRemoveCartItemMutation,
  useClearCartMutation,
} from "./addtocartapislice"


const CartPage = () => {
  const navigate = useNavigate();
  const { data, isLoading, refetch } = useGetCartQuery();
  const [updateItem] = useUpdateCartItemMutation();
  const [removeItem] = useRemoveCartItemMutation();
  const [clearCart] = useClearCartMutation();

  // Local qty state for "Update Cart" flow
  const [localQtys, setLocalQtys] = useState({});

  const cartItems = data?.data?.items || [];
  console.log(cartItems,"cartItems")

  const getQty = (itemId, defaultQty) =>
    localQtys[itemId] !== undefined ? localQtys[itemId] : defaultQty;

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * getQty(item._id, item.quantity), 0
  );

  const handleUpdateCart = async () => {
    try {
      await Promise.all(
        Object.entries(localQtys).map(([itemId, qty]) =>
          updateItem({ itemId, quantity: qty }).unwrap()
        )
      );
      setLocalQtys({});
      refetch();
    } catch (err) {
      console.error("Update failed", err);
    }
  };

  const handleRemove = async (itemId) => {
    await removeItem(itemId).unwrap();
    refetch();
  };

  const handleClear = async () => {
    await clearCart().unwrap();
    refetch();
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-[#ee7361] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="max-w-[1100px] mx-auto px-4 py-12">
      {/* Title */}
      <h1 className="text-[28px] font-bold text-center text-gray-900 mb-10 tracking-wide">
        Shopping Cart
      </h1>

      {cartItems.length === 0 ? (
        /* ── Empty state ── */
        <div className="text-center py-20">
          <svg className="mx-auto mb-4 text-gray-200" width="56" height="56"
            viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
            <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
            <line x1="3" y1="6" x2="21" y2="6" />
            <path d="M16 10a4 4 0 0 1-8 0" />
          </svg>
          <p className="text-[16px] text-gray-500 font-medium mb-4">Your cart is empty</p>
          <Link to="/"
            className="inline-block px-6 py-2.5 bg-black text-white text-[12px]
              font-bold uppercase tracking-widest no-underline hover:bg-gray-800 transition-colors">
            Continue Shopping
          </Link>
        </div>
      ) : (
        <>
          {/* ── Table ── */}
          <div className="w-full border-t border-b border-gray-200">
            {/* Header */}
            <div className="hidden md:grid grid-cols-[2fr_1fr_1fr_1fr_auto] gap-4
              px-4 py-3 border-b border-gray-200">
              {["PRODUCT", "PRICE", "QUANTITY", "TOTAL", ""].map((h) => (
                <span key={h} className="text-[11px] font-bold uppercase tracking-widest text-gray-500">
                  {h}
                </span>
              ))}
            </div>

            {/* Rows */}
            {cartItems.map((item) => {
              const qty = getQty(item._id, item.quantity);
              const total = item.price * qty;

              const primaryImage = [...(item.images || [])]
                .sort((a, b) =>
                  a.isPrimary === b.isPrimary
                    ? a.sortOrder - b.sortOrder
                    : a.isPrimary ? -1 : 1
                )[0]?.url || "";

              return (
                <div
                  key={item._id}
                  className="grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr_1fr_auto]
                    gap-4 items-center px-4 py-5 border-b border-gray-100"
                >
                  {/* Product */}
                  <div className="flex items-center gap-4">
                    <div className="w-[64px] h-[76px] bg-gray-100 shrink-0 overflow-hidden">
                      {primaryImage
                        ? <img src={primaryImage} alt={item.name}
                            className="w-full h-full object-cover object-top" />
                        : <div className="w-full h-full bg-gray-200" />
                      }
                    </div>
                    <div className="flex flex-col gap-1">
                      <Link
                        to={`/product/${item.productId}`}
                        className="text-[13px] font-semibold text-gray-900 no-underline
                          hover:text-[#ee7361] transition-colors"
                      >
                        {item.name}
                      </Link>
                      {item.size && (
                        <span className="text-[12px] text-gray-500">
                          Size: {item.size}
                        </span>
                      )}
                      {item.colour && (
                        <span className="text-[12px] text-gray-500">
                          Colour: {item.colour}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Price */}
                  <div className="flex flex-col">
                    <span className="text-[10px] text-gray-400 md:hidden uppercase mb-0.5">Price</span>
                    <span className="text-[12px] text-gray-400 uppercase tracking-wide">MRP</span>
                    <span className="text-[13px] font-semibold text-gray-800">
                      ₹{item.price?.toLocaleString("en-IN")}.00
                    </span>
                  </div>

                  {/* Quantity stepper */}
                  <div className="flex flex-col">
                    <span className="text-[10px] text-gray-400 md:hidden uppercase mb-0.5">Quantity</span>
                    <div className="flex items-center border border-gray-300 w-fit">
                      <button
                        onClick={() =>
                          setLocalQtys((prev) => ({
                            ...prev,
                            [item._id]: Math.max(1, qty - 1),
                          }))
                        }
                        className="w-[32px] h-[34px] flex items-center justify-center
                          bg-transparent border-none cursor-pointer text-gray-600
                          hover:bg-gray-100 text-[16px]"
                      >
                        −
                      </button>
                      <span className="w-[36px] text-center text-[13px] font-semibold text-gray-900">
                        {qty}
                      </span>
                      <button
                        onClick={() =>
                          setLocalQtys((prev) => ({
                            ...prev,
                            [item._id]: qty + 1,
                          }))
                        }
                        className="w-[32px] h-[34px] flex items-center justify-center
                          bg-transparent border-none cursor-pointer text-gray-600
                          hover:bg-gray-100 text-[16px]"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Total */}
                  <div className="flex flex-col">
                    <span className="text-[10px] text-gray-400 md:hidden uppercase mb-0.5">Total</span>
                    <span className="text-[12px] text-gray-400 uppercase tracking-wide">MRP</span>
                    <span className="text-[13px] font-semibold text-gray-800">
                      ₹{total?.toLocaleString("en-IN")}.00
                    </span>
                  </div>

                  {/* Edit / Delete icons */}
                  <div className="flex items-center gap-2">
                    {/* Edit — navigate to product */}
                    <button
                      onClick={() => navigate(`/product/${item.productId}`)}
                      className="p-1 text-gray-400 hover:text-gray-700 bg-transparent
                        border-none cursor-pointer transition-colors"
                      title="Edit"
                    >
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
                        stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                        <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                      </svg>
                    </button>

                    {/* Delete */}
                    <button
                      onClick={() => handleRemove(item._id)}
                      className="p-1 text-gray-400 hover:text-red-500 bg-transparent
                        border-none cursor-pointer transition-colors"
                      title="Remove"
                    >
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
                        stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="18" y1="6" x2="6" y2="18" />
                        <line x1="6" y1="6" x2="18" y2="18" />
                      </svg>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* ── Action buttons row ── */}
          <div className="flex flex-wrap items-center gap-3 mt-6">
            <Link
              to="/"
              className="px-5 py-2.5 border border-gray-300 text-[11px] font-bold
                uppercase tracking-widest text-gray-700 no-underline
                hover:border-gray-500 hover:text-gray-900 transition-colors"
            >
              Continue Shopping
            </Link>
            <button
              onClick={handleClear}
              className="px-5 py-2.5 border border-gray-300 text-[11px] font-bold
                uppercase tracking-widest text-gray-700 bg-transparent cursor-pointer
                hover:border-gray-500 hover:text-gray-900 transition-colors"
            >
              Clear Shopping Cart
            </button>
            <button
              onClick={handleUpdateCart}
              disabled={Object.keys(localQtys).length === 0}
              className="px-5 py-2.5 border border-gray-300 text-[11px] font-bold
                uppercase tracking-widest text-gray-700 bg-transparent cursor-pointer
                hover:border-gray-500 hover:text-gray-900 transition-colors
                disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Update Cart
            </button>
          </div>

          {/* ── Summary box ── */}
          <div className="flex justify-end mt-8">
            <div className="w-full max-w-[340px] border border-gray-200 p-6 flex flex-col gap-4">

              <div className="flex items-center justify-between">
                <span className="text-[13px] font-semibold text-gray-700">Subtotal</span>
                <span className="text-[13px] font-bold text-gray-900">
                  ₹{subtotal.toLocaleString("en-IN")}.00
                </span>
              </div>

              <div className="flex items-center justify-between border-t border-gray-100 pt-3">
                <span className="text-[13px] text-gray-500">
                  Shipping <span className="text-gray-400">(Free Shipping – Free)</span>
                </span>
                <span className="text-[13px] font-semibold text-gray-700">₹0.00</span>
              </div>

              <div className="flex items-center justify-between border-t border-gray-200 pt-3">
                <span className="text-[14px] font-bold text-gray-900">Order Total</span>
                <span className="text-[14px] font-bold text-gray-900">
                  ₹{subtotal.toLocaleString("en-IN")}.00
                </span>
              </div>

              <button
                onClick={() => navigate("/checkout")}
                className="w-full h-[46px] bg-black text-white text-[12px] font-bold
                  uppercase tracking-widest border-none cursor-pointer
                  hover:bg-gray-800 transition-colors mt-2"
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default CartPage;