// pages/OrderDetailPage.jsx
import { useParams, Link, useNavigate } from "react-router-dom";
import {
  useGetMyOrderByIdQuery,
  useCancelMyOrderMutation,
  useRequestReturnMutation,
} from "./orderapislice";

const STATUS_COLORS = {
  pending:          "bg-yellow-100 text-yellow-700",
  confirmed:        "bg-blue-100 text-blue-700",
  processing:       "bg-blue-100 text-blue-700",
  shipped:          "bg-purple-100 text-purple-700",
  delivered:        "bg-green-100 text-green-700",
  cancelled:        "bg-red-100 text-red-700",
  return_requested: "bg-orange-100 text-orange-700",
  returned:         "bg-gray-100 text-gray-700",
};

const ORDER_STEPS = ["pending", "confirmed", "processing", "shipped", "delivered"];

const OrderDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { data, isLoading, error } = useGetMyOrderByIdQuery(id);
  const [cancelOrder, { isLoading: isCancelling }] = useCancelMyOrderMutation();
  const [requestReturn, { isLoading: isReturning }] = useRequestReturnMutation();

  const order = data?.data?.order;

  const handleCancel = async () => {
    if (!window.confirm("Cancel this order?")) return;
    try {
      await cancelOrder(id).unwrap();
    } catch (err) {
      alert(err?.data?.message || "Failed to cancel order");
    }
  };

  const handleReturn = async () => {
    if (!window.confirm("Request return for this order?")) return;
    try {
      await requestReturn(id).unwrap();
    } catch (err) {
      alert(err?.data?.message || "Failed to request return");
    }
  };

  if (isLoading) {
    return (
      <div className="max-w-[900px] mx-auto px-4 py-10 animate-pulse">
        <div className="h-5 bg-gray-200 rounded w-1/4 mb-6" />
        <div className="h-4 bg-gray-200 rounded w-1/3 mb-3" />
        <div className="h-4 bg-gray-200 rounded w-1/2 mb-3" />
        <div className="h-32 bg-gray-200 rounded mb-4" />
        <div className="h-32 bg-gray-200 rounded" />
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <p className="text-[15px] text-gray-500">Order not found</p>
        <Link to="/orders"
          className="px-5 py-2 bg-black text-white text-[12px] font-bold
            uppercase tracking-widest no-underline hover:bg-[#ee7361] transition-colors">
          My Orders
        </Link>
      </div>
    );
  }

  const isCancellable = ["pending", "confirmed"].includes(order.status);
  const isReturnable = order.status === "delivered";
  const currentStep = ORDER_STEPS.indexOf(order.status);
  const isCancelled = ["cancelled", "return_requested", "returned"].includes(order.status);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-[900px] mx-auto px-4 py-10">

        {/* Back */}
        <button
          onClick={() => navigate("/orders")}
          className="flex items-center gap-1.5 text-[12px] text-gray-400
            hover:text-[#ee7361] transition-colors bg-transparent border-none
            cursor-pointer mb-6 p-0"
        >
          ← Back to Orders
        </button>

        {/* Header */}
        <div className="flex items-start justify-between flex-wrap gap-3 mb-6">
          <div>
            <h1 className="text-[20px] font-black uppercase tracking-[2px] text-[#111] m-0">
              Order Details
            </h1>
            <p className="text-[12px] text-gray-400 mt-1 m-0">
              {order.invoiceNumber} · Placed on{" "}
              {new Date(order.createdAt).toLocaleDateString("en-IN", {
                day: "numeric", month: "long", year: "numeric"
              })}
            </p>
          </div>
          <span className={`text-[11px] font-bold uppercase tracking-widest
            px-3 py-1.5 rounded-sm ${STATUS_COLORS[order.status] || "bg-gray-100 text-gray-600"}`}>
            {order.status.replace("_", " ")}
          </span>
        </div>

        {/* ── Order Progress ── */}
        {!isCancelled && (
          <div className="bg-white border border-gray-100 rounded-md p-5 mb-5">
            <h2 className="text-[12px] font-bold uppercase tracking-widest text-gray-400 mb-5 m-0">
              Order Progress
            </h2>
            <div className="flex items-center justify-between relative">
              {/* Progress line */}
              <div className="absolute top-4 left-0 right-0 h-[2px] bg-gray-100 z-0" />
              <div
                className="absolute top-4 left-0 h-[2px] bg-[#ee7361] z-0 transition-all duration-500"
                style={{
                  width: currentStep >= 0
                    ? `${(currentStep / (ORDER_STEPS.length - 1)) * 100}%`
                    : "0%"
                }}
              />

              {ORDER_STEPS.map((step, idx) => {
                const done = idx <= currentStep;
                return (
                  <div key={step} className="flex flex-col items-center gap-2 z-10">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center
                      border-2 transition-all
                      ${done
                        ? "bg-[#ee7361] border-[#ee7361]"
                        : "bg-white border-gray-200"
                      }`}>
                      {done ? (
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none"
                          stroke="white" strokeWidth="3">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      ) : (
                        <div className="w-2 h-2 rounded-full bg-gray-200" />
                      )}
                    </div>
                    <span className={`text-[9px] font-bold uppercase tracking-wide text-center
                      ${done ? "text-[#ee7361]" : "text-gray-400"}`}>
                      {step}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <div className="flex flex-col lg:flex-row gap-5">

          {/* ── LEFT ── */}
          <div className="flex-1 flex flex-col gap-5">

            {/* Order Items */}
            <div className="bg-white border border-gray-100 rounded-md p-5">
              <h2 className="text-[12px] font-bold uppercase tracking-widest text-gray-400 mb-4 m-0">
                Items Ordered
              </h2>
              <div className="flex flex-col divide-y divide-gray-50">
                {order.items?.map((item) => (
                  <div key={item._id} className="flex items-center gap-4 py-3">
                    {/* Image */}
                    <div className="w-[60px] h-[74px] rounded bg-gray-100 overflow-hidden shrink-0">
                      {item.imageUrl ? (
                        <img src={item.imageUrl} alt={item.productName}
                          className="w-full h-full object-cover object-top" />
                      ) : (
                        <div className="w-full h-full bg-gray-200" />
                      )}
                    </div>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <p className="text-[13px] font-semibold text-[#111] m-0">
                        {item.productName}
                      </p>
                      <p className="text-[11px] text-gray-400 mt-0.5 m-0">
                        Size: {item.size} · Colour: {item.colour}
                      </p>
                      <p className="text-[11px] text-gray-400 m-0">
                        Qty: {item.quantity} × ₹{item.unitPrice?.toLocaleString("en-IN")}
                      </p>
                    </div>

                    {/* Total */}
                    <span className="text-[13px] font-bold text-[#111] shrink-0">
                      ₹{item.totalPrice?.toLocaleString("en-IN")}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Shipping Address */}
            <div className="bg-white border border-gray-100 rounded-md p-5">
              <h2 className="text-[12px] font-bold uppercase tracking-widest text-gray-400 mb-3 m-0">
                Shipping Address
              </h2>
              {order.shippingAddress && (
                <div className="text-[13px] text-gray-700 leading-relaxed">
                  <p className="font-semibold m-0">{order.shippingAddress.fullName}</p>
                  <p className="m-0">{order.shippingAddress.line1}</p>
                  {order.shippingAddress.line2 && (
                    <p className="m-0">{order.shippingAddress.line2}</p>
                  )}
                  <p className="m-0">
                    {order.shippingAddress.city}, {order.shippingAddress.state} –{" "}
                    {order.shippingAddress.pincode}
                  </p>
                  <p className="m-0">{order.shippingAddress.country}</p>
                  <p className="mt-1 m-0 text-gray-500">📞 {order.shippingAddress.phone}</p>
                </div>
              )}
            </div>

            {/* Tracking */}
            {order.trackingNumber && (
              <div className="bg-white border border-gray-100 rounded-md p-5">
                <h2 className="text-[12px] font-bold uppercase tracking-widest text-gray-400 mb-3 m-0">
                  Tracking Info
                </h2>
                <p className="text-[13px] text-gray-700 m-0">
                  <span className="font-semibold">Courier:</span> {order.courierPartner}
                </p>
                <p className="text-[13px] text-gray-700 mt-1 m-0">
                  <span className="font-semibold">Tracking No:</span> {order.trackingNumber}
                </p>
              </div>
            )}
          </div>

          {/* ── RIGHT — Summary ── */}
          <div className="w-full lg:w-[300px] flex flex-col gap-5">

            {/* Price Breakdown */}
            <div className="bg-white border border-gray-100 rounded-md p-5">
              <h2 className="text-[12px] font-bold uppercase tracking-widest text-gray-400 mb-4 m-0">
                Price Details
              </h2>
              <div className="flex flex-col gap-2.5">
                <div className="flex justify-between text-[12px] text-gray-600">
                  <span>Subtotal</span>
                  <span>₹{order.subtotal?.toLocaleString("en-IN")}</span>
                </div>
                {order.discountAmount > 0 && (
                  <div className="flex justify-between text-[12px] text-green-600">
                    <span>Discount {order.couponCode && `(${order.couponCode})`}</span>
                    <span>− ₹{order.discountAmount?.toLocaleString("en-IN")}</span>
                  </div>
                )}
                <div className="flex justify-between text-[12px] text-gray-600">
                  <span>Shipping</span>
                  <span>{order.shippingCharge === 0 ? "Free" : `₹${order.shippingCharge}`}</span>
                </div>
                <div className="flex justify-between text-[14px] font-bold text-[#111]
                  pt-2.5 border-t border-gray-100 mt-1">
                  <span>Total</span>
                  <span>₹{order.totalAmount?.toLocaleString("en-IN")}</span>
                </div>
              </div>
            </div>

            {/* Payment Info */}
            <div className="bg-white border border-gray-100 rounded-md p-5">
              <h2 className="text-[12px] font-bold uppercase tracking-widest text-gray-400 mb-3 m-0">
                Payment
              </h2>
              <p className="text-[13px] text-gray-700 capitalize m-0">
                Method: <span className="font-semibold">{order.paymentMethod}</span>
              </p>
              <p className="text-[13px] mt-1 m-0">
                Status:{" "}
                <span className={`font-bold capitalize ${
                  order.paymentStatus === "paid" ? "text-green-600" :
                  order.paymentStatus === "failed" ? "text-red-500" :
                  "text-yellow-600"
                }`}>
                  {order.paymentStatus}
                </span>
              </p>
            </div>

            {/* Action buttons */}
            <div className="flex flex-col gap-2">
              {isCancellable && (
                <button
                  onClick={handleCancel}
                  disabled={isCancelling}
                  className="w-full py-2.5 border border-red-200 text-red-400
                    text-[12px] font-bold uppercase tracking-widest bg-white
                    cursor-pointer hover:bg-red-50 transition-colors rounded
                    disabled:opacity-50"
                >
                  {isCancelling ? "Cancelling..." : "Cancel Order"}
                </button>
              )}
              {isReturnable && (
                <button
                  onClick={handleReturn}
                  disabled={isReturning}
                  className="w-full py-2.5 border border-gray-300 text-gray-600
                    text-[12px] font-bold uppercase tracking-widest bg-white
                    cursor-pointer hover:bg-gray-50 transition-colors rounded
                    disabled:opacity-50"
                >
                  {isReturning ? "Requesting..." : "Request Return"}
                </button>
              )}
              <Link
                to="/"
                className="w-full py-2.5 bg-black text-white text-center
                  text-[12px] font-bold uppercase tracking-widest no-underline
                  hover:bg-[#ee7361] transition-colors rounded"
              >
                Continue Shopping
              </Link>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetailPage;