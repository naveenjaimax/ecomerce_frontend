// components/AddToCartModal.jsx
import { Link } from "react-router-dom";

const AddToCartModal = ({ isOpen, onClose, product, variant, cartSubtotal }) => {
  if (!isOpen) return null;

  const primaryImage = [...(product?.images || [])]
    .sort((a, b) =>
      a.isPrimary === b.isPrimary ? a.sortOrder - b.sortOrder : a.isPrimary ? -1 : 1
    )[0]?.url || "";

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/40 z-[99998]"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
        bg-white z-[99999] w-[90vw] max-w-[480px] shadow-2xl">

        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3 border-b border-gray-200">
          <div className="flex items-center gap-2">
            {/* Green checkmark */}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
              stroke="#22c55e" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
            <span className="text-[13px] font-semibold text-gray-800">
              1 item added to your cart
            </span>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-700 bg-transparent border-none
              cursor-pointer text-xl leading-none"
          >
            ×
          </button>
        </div>

        {/* Product row */}
        <div className="flex items-center gap-4 px-5 py-4 border-b border-gray-100">
          {/* Thumbnail */}
          <div className="w-[72px] h-[88px] bg-gray-100 shrink-0 overflow-hidden">
            {primaryImage
              ? <img src={primaryImage} alt={product?.name}
                  className="w-full h-full object-cover object-top" />
              : <div className="w-full h-full bg-gray-200" />
            }
          </div>

          {/* Info */}
          <div className="flex flex-col gap-1">
            <span className="text-[12px] font-bold uppercase tracking-wide text-gray-900">
              {product?.name}
            </span>
            {variant?.colour && (
              <span className="text-[12px] text-gray-500">
                Colour: {variant.colour}
              </span>
            )}
            {variant?.size && (
              <span className="text-[12px] text-gray-500">
                Size: {variant.size}
              </span>
            )}
            <span className="text-[12px] text-gray-500">Quantity: 1</span>
            <span className="text-[13px] font-semibold text-gray-800 mt-1">
              Cart Subtotal:{" "}
              <span className="font-bold">
                MRP ₹{cartSubtotal?.toLocaleString("en-IN")}.00
              </span>
            </span>
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex items-center gap-3 px-5 py-4">
          <button
            onClick={onClose}
            className="flex-1 h-[42px] bg-black text-white text-[12px] font-bold
              uppercase tracking-widest border-none cursor-pointer
              hover:bg-gray-800 transition-colors"
          >
            Continue Shopping
          </button>
          <Link
            to="/cart"
            onClick={onClose}
            className="flex-1 h-[42px] bg-[#ee7361] text-white text-[12px] font-bold
              uppercase tracking-widest flex items-center justify-center no-underline
              hover:bg-[#e5614e] transition-colors"
          >
            Proceed to Cart
          </Link>
        </div>
      </div>
    </>
  );
};

export default AddToCartModal;