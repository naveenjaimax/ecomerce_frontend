// // pages/OrderDetailPage.jsx
// import { useParams, Link, useNavigate } from "react-router-dom";
// import {
//   useGetMyOrderByIdQuery,
//   useCancelMyOrderMutation,
//   useRequestReturnMutation,
// } from "./orderapislice";

// const STATUS_COLORS = {
//   pending:          "bg-yellow-100 text-yellow-700",
//   confirmed:        "bg-blue-100 text-blue-700",
//   processing:       "bg-blue-100 text-blue-700",
//   shipped:          "bg-purple-100 text-purple-700",
//   delivered:        "bg-green-100 text-green-700",
//   cancelled:        "bg-red-100 text-red-700",
//   return_requested: "bg-orange-100 text-orange-700",
//   returned:         "bg-gray-100 text-gray-700",
// };

// const ORDER_STEPS = ["pending", "confirmed", "processing", "shipped", "delivered"];

// const OrderDetailPage = () => {
//   const { id } = useParams();
//   const navigate = useNavigate();

//   const { data, isLoading, error } = useGetMyOrderByIdQuery(id);
//   const [cancelOrder, { isLoading: isCancelling }] = useCancelMyOrderMutation();
//   const [requestReturn, { isLoading: isReturning }] = useRequestReturnMutation();

//   const order = data?.data?.order;

//   const handleCancel = async () => {
//     if (!window.confirm("Cancel this order?")) return;
//     try {
//       await cancelOrder(id).unwrap();
//     } catch (err) {
//       alert(err?.data?.message || "Failed to cancel order");
//     }
//   };

//   const handleReturn = async () => {
//     if (!window.confirm("Request return for this order?")) return;
//     try {
//       await requestReturn(id).unwrap();
//     } catch (err) {
//       alert(err?.data?.message || "Failed to request return");
//     }
//   };

//   if (isLoading) {
//     return (
//       <div className="max-w-[900px] mx-auto px-4 py-10 animate-pulse">
//         <div className="h-5 bg-gray-200 rounded w-1/4 mb-6" />
//         <div className="h-4 bg-gray-200 rounded w-1/3 mb-3" />
//         <div className="h-4 bg-gray-200 rounded w-1/2 mb-3" />
//         <div className="h-32 bg-gray-200 rounded mb-4" />
//         <div className="h-32 bg-gray-200 rounded" />
//       </div>
//     );
//   }

//   if (error || !order) {
//     return (
//       <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
//         <p className="text-[15px] text-gray-500">Order not found</p>
//         <Link to="/orders"
//           className="px-5 py-2 bg-black text-white text-[12px] font-bold
//             uppercase tracking-widest no-underline hover:bg-[#ee7361] transition-colors">
//           My Orders
//         </Link>
//       </div>
//     );
//   }

//   const isCancellable = ["pending", "confirmed"].includes(order.status);
//   const isReturnable = order.status === "delivered";
//   const currentStep = ORDER_STEPS.indexOf(order.status);
//   const isCancelled = ["cancelled", "return_requested", "returned"].includes(order.status);

//   return (
//     <div className="min-h-screen bg-gray-50">
//       <div className="max-w-[900px] mx-auto px-4 py-10">

//         {/* Back */}
//         <button
//           onClick={() => navigate("/orders")}
//           className="flex items-center gap-1.5 text-[12px] text-gray-400
//             hover:text-[#ee7361] transition-colors bg-transparent border-none
//             cursor-pointer mb-6 p-0"
//         >
//           ← Back to Orders
//         </button>

//         {/* Header */}
//         <div className="flex items-start justify-between flex-wrap gap-3 mb-6">
//           <div>
//             <h1 className="text-[20px] font-black uppercase tracking-[2px] text-[#111] m-0">
//               Order Details
//             </h1>
//             <p className="text-[12px] text-gray-400 mt-1 m-0">
//               {order.invoiceNumber} · Placed on{" "}
//               {new Date(order.createdAt).toLocaleDateString("en-IN", {
//                 day: "numeric", month: "long", year: "numeric"
//               })}
//             </p>
//           </div>
//           <span className={`text-[11px] font-bold uppercase tracking-widest
//             px-3 py-1.5 rounded-sm ${STATUS_COLORS[order.status] || "bg-gray-100 text-gray-600"}`}>
//             {order.status.replace("_", " ")}
//           </span>
//         </div>

//         {/* ── Order Progress ── */}
//         {!isCancelled && (
//           <div className="bg-white border border-gray-100 rounded-md p-5 mb-5">
//             <h2 className="text-[12px] font-bold uppercase tracking-widest text-gray-400 mb-5 m-0">
//               Order Progress
//             </h2>
//             <div className="flex items-center justify-between relative">
//               {/* Progress line */}
//               <div className="absolute top-4 left-0 right-0 h-[2px] bg-gray-100 z-0" />
//               <div
//                 className="absolute top-4 left-0 h-[2px] bg-[#ee7361] z-0 transition-all duration-500"
//                 style={{
//                   width: currentStep >= 0
//                     ? `${(currentStep / (ORDER_STEPS.length - 1)) * 100}%`
//                     : "0%"
//                 }}
//               />

//               {ORDER_STEPS.map((step, idx) => {
//                 const done = idx <= currentStep;
//                 return (
//                   <div key={step} className="flex flex-col items-center gap-2 z-10">
//                     <div className={`w-8 h-8 rounded-full flex items-center justify-center
//                       border-2 transition-all
//                       ${done
//                         ? "bg-[#ee7361] border-[#ee7361]"
//                         : "bg-white border-gray-200"
//                       }`}>
//                       {done ? (
//                         <svg width="12" height="12" viewBox="0 0 24 24" fill="none"
//                           stroke="white" strokeWidth="3">
//                           <polyline points="20 6 9 17 4 12" />
//                         </svg>
//                       ) : (
//                         <div className="w-2 h-2 rounded-full bg-gray-200" />
//                       )}
//                     </div>
//                     <span className={`text-[9px] font-bold uppercase tracking-wide text-center
//                       ${done ? "text-[#ee7361]" : "text-gray-400"}`}>
//                       {step}
//                     </span>
//                   </div>
//                 );
//               })}
//             </div>
//           </div>
//         )}

//         <div className="flex flex-col lg:flex-row gap-5">

//           {/* ── LEFT ── */}
//           <div className="flex-1 flex flex-col gap-5">

//             {/* Order Items */}
//             <div className="bg-white border border-gray-100 rounded-md p-5">
//               <h2 className="text-[12px] font-bold uppercase tracking-widest text-gray-400 mb-4 m-0">
//                 Items Ordered
//               </h2>
//               <div className="flex flex-col divide-y divide-gray-50">
//                 {order.items?.map((item) => (
//                   <div key={item._id} className="flex items-center gap-4 py-3">
//                     {/* Image */}
//                     <div className="w-[60px] h-[74px] rounded bg-gray-100 overflow-hidden shrink-0">
//                       {item.imageUrl ? (
//                         <img src={item.imageUrl} alt={item.productName}
//                           className="w-full h-full object-cover object-top" />
//                       ) : (
//                         <div className="w-full h-full bg-gray-200" />
//                       )}
//                     </div>

//                     {/* Info */}
//                     <div className="flex-1 min-w-0">
//                       <p className="text-[13px] font-semibold text-[#111] m-0">
//                         {item.productName}
//                       </p>
//                       <p className="text-[11px] text-gray-400 mt-0.5 m-0">
//                         Size: {item.size} · Colour: {item.colour}
//                       </p>
//                       <p className="text-[11px] text-gray-400 m-0">
//                         Qty: {item.quantity} × ₹{item.unitPrice?.toLocaleString("en-IN")}
//                       </p>
//                     </div>

//                     {/* Total */}
//                     <span className="text-[13px] font-bold text-[#111] shrink-0">
//                       ₹{item.totalPrice?.toLocaleString("en-IN")}
//                     </span>
//                   </div>
//                 ))}
//               </div>
//             </div>

//             {/* Shipping Address */}
//             <div className="bg-white border border-gray-100 rounded-md p-5">
//               <h2 className="text-[12px] font-bold uppercase tracking-widest text-gray-400 mb-3 m-0">
//                 Shipping Address
//               </h2>
//               {order.shippingAddress && (
//                 <div className="text-[13px] text-gray-700 leading-relaxed">
//                   <p className="font-semibold m-0">{order.shippingAddress.fullName}</p>
//                   <p className="m-0">{order.shippingAddress.line1}</p>
//                   {order.shippingAddress.line2 && (
//                     <p className="m-0">{order.shippingAddress.line2}</p>
//                   )}
//                   <p className="m-0">
//                     {order.shippingAddress.city}, {order.shippingAddress.state} –{" "}
//                     {order.shippingAddress.pincode}
//                   </p>
//                   <p className="m-0">{order.shippingAddress.country}</p>
//                   <p className="mt-1 m-0 text-gray-500">📞 {order.shippingAddress.phone}</p>
//                 </div>
//               )}
//             </div>

//             {/* Tracking */}
//             {order.trackingNumber && (
//               <div className="bg-white border border-gray-100 rounded-md p-5">
//                 <h2 className="text-[12px] font-bold uppercase tracking-widest text-gray-400 mb-3 m-0">
//                   Tracking Info
//                 </h2>
//                 <p className="text-[13px] text-gray-700 m-0">
//                   <span className="font-semibold">Courier:</span> {order.courierPartner}
//                 </p>
//                 <p className="text-[13px] text-gray-700 mt-1 m-0">
//                   <span className="font-semibold">Tracking No:</span> {order.trackingNumber}
//                 </p>
//               </div>
//             )}
//           </div>

//           {/* ── RIGHT — Summary ── */}
//           <div className="w-full lg:w-[300px] flex flex-col gap-5">

//             {/* Price Breakdown */}
//             <div className="bg-white border border-gray-100 rounded-md p-5">
//               <h2 className="text-[12px] font-bold uppercase tracking-widest text-gray-400 mb-4 m-0">
//                 Price Details
//               </h2>
//               <div className="flex flex-col gap-2.5">
//                 <div className="flex justify-between text-[12px] text-gray-600">
//                   <span>Subtotal</span>
//                   <span>₹{order.subtotal?.toLocaleString("en-IN")}</span>
//                 </div>
//                 {order.discountAmount > 0 && (
//                   <div className="flex justify-between text-[12px] text-green-600">
//                     <span>Discount {order.couponCode && `(${order.couponCode})`}</span>
//                     <span>− ₹{order.discountAmount?.toLocaleString("en-IN")}</span>
//                   </div>
//                 )}
//                 <div className="flex justify-between text-[12px] text-gray-600">
//                   <span>Shipping</span>
//                   <span>{order.shippingCharge === 0 ? "Free" : `₹${order.shippingCharge}`}</span>
//                 </div>
//                 <div className="flex justify-between text-[14px] font-bold text-[#111]
//                   pt-2.5 border-t border-gray-100 mt-1">
//                   <span>Total</span>
//                   <span>₹{order.totalAmount?.toLocaleString("en-IN")}</span>
//                 </div>
//               </div>
//             </div>

//             {/* Payment Info */}
//             <div className="bg-white border border-gray-100 rounded-md p-5">
//               <h2 className="text-[12px] font-bold uppercase tracking-widest text-gray-400 mb-3 m-0">
//                 Payment
//               </h2>
//               <p className="text-[13px] text-gray-700 capitalize m-0">
//                 Method: <span className="font-semibold">{order.paymentMethod}</span>
//               </p>
//               <p className="text-[13px] mt-1 m-0">
//                 Status:{" "}
//                 <span className={`font-bold capitalize ${
//                   order.paymentStatus === "paid" ? "text-green-600" :
//                   order.paymentStatus === "failed" ? "text-red-500" :
//                   "text-yellow-600"
//                 }`}>
//                   {order.paymentStatus}
//                 </span>
//               </p>
//             </div>

//             {/* Action buttons */}
//             <div className="flex flex-col gap-2">
//               {isCancellable && (
//                 <button
//                   onClick={handleCancel}
//                   disabled={isCancelling}
//                   className="w-full py-2.5 border border-red-200 text-red-400
//                     text-[12px] font-bold uppercase tracking-widest bg-white
//                     cursor-pointer hover:bg-red-50 transition-colors rounded
//                     disabled:opacity-50"
//                 >
//                   {isCancelling ? "Cancelling..." : "Cancel Order"}
//                 </button>
//               )}
//               {isReturnable && (
//                 <button
//                   onClick={handleReturn}
//                   disabled={isReturning}
//                   className="w-full py-2.5 border border-gray-300 text-gray-600
//                     text-[12px] font-bold uppercase tracking-widest bg-white
//                     cursor-pointer hover:bg-gray-50 transition-colors rounded
//                     disabled:opacity-50"
//                 >
//                   {isReturning ? "Requesting..." : "Request Return"}
//                 </button>
//               )}
//               <Link
//                 to="/"
//                 className="w-full py-2.5 bg-black text-white text-center
//                   text-[12px] font-bold uppercase tracking-widest no-underline
//                   hover:bg-[#ee7361] transition-colors rounded"
//               >
//                 Continue Shopping
//               </Link>
//             </div>

//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default OrderDetailPage;

// import { useParams, Link, useNavigate } from "react-router-dom";
// import {
//     useGetMyOrderByIdQuery,
//     useCancelMyOrderMutation,
//     useRequestReturnMutation,
// } from "./orderApiSlice";

// const STATUS_COLORS = {
//     pending: "bg-yellow-100 text-yellow-700",
//     confirmed: "bg-blue-100 text-blue-700",
//     processing: "bg-blue-100 text-blue-700",
//     shipped: "bg-purple-100 text-purple-700",
//     delivered: "bg-green-100 text-green-700",
//     cancelled: "bg-red-100 text-red-700",
//     return_requested: "bg-orange-100 text-orange-700",
//     returned: "bg-gray-100 text-gray-700",
// };

// const ORDER_STEPS = ["pending", "confirmed", "processing", "shipped", "delivered"];

// const fmt = (date) =>
//     date
//         ? new Date(date).toLocaleDateString("en-IN", {
//             day: "numeric", month: "short", year: "numeric",
//         })
//         : null;

// const OrderDetailPage = () => {
//     // const { id }   = useParams();
//     const navigate = useNavigate();

//     const id = "69b5224c62a2eed1cf776717"

//     const { data, isLoading, error } = useGetMyOrderByIdQuery(id);
//     const [cancelOrder, { isLoading: isCancelling }] = useCancelMyOrderMutation();
//     const [requestReturn, { isLoading: isReturning }] = useRequestReturnMutation();

//     // response shape: { success, message, data: { order: {...} } }
//     const order = data?.data?.order;

//     const handleCancel = async () => {
//         const reason = window.prompt("Reason for cancellation (optional):");
//         if (reason === null) return;
//         try {
//             await cancelOrder({ id, cancellationReason: reason }).unwrap();
//         } catch (err) {
//             alert(err?.data?.message || "Failed to cancel order");
//         }
//     };

//     const handleReturn = async () => {
//         const reason = window.prompt("Reason for return (optional):");
//         if (reason === null) return;
//         try {
//             await requestReturn({ id, returnReason: reason }).unwrap();
//         } catch (err) {
//             alert(err?.data?.message || "Failed to request return");
//         }
//     };

//     if (isLoading) {
//         return (
//             <div className="max-w-[900px] mx-auto px-4 py-10 animate-pulse">
//                 <div className="h-5 bg-gray-200 rounded w-1/4 mb-6" />
//                 <div className="h-4 bg-gray-200 rounded w-1/3 mb-3" />
//                 <div className="h-4 bg-gray-200 rounded w-1/2 mb-3" />
//                 <div className="h-32 bg-gray-200 rounded mb-4" />
//                 <div className="h-32 bg-gray-200 rounded" />
//             </div>
//         );
//     }

//     if (error || !order) {
//         return (
//             <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
//                 <p className="text-[15px] text-gray-500">Order not found</p>
//                 <Link to="/orders"
//                     className="px-5 py-2 bg-black text-white text-[12px] font-bold
//                         uppercase tracking-widest no-underline hover:bg-[#ee7361] transition-colors">
//                     My Orders
//                 </Link>
//             </div>
//         );
//     }

//     const isCancellable = ["pending", "confirmed"].includes(order.status);
//     const isReturnable = order.status === "delivered";
//     const currentStep = ORDER_STEPS.indexOf(order.status);
//     const isCancelled = ["cancelled", "return_requested", "returned"].includes(order.status);

//     // Delivery timeline rows — only show dates that exist
//     const deliveryTimeline = [
//         { label: "Order Placed", value: order.createdAt, show: true },
//         { label: "Confirmed", value: order.confirmedAt, show: !!order.confirmedAt },
//         { label: "Shipped", value: order.shippedAt, show: !!order.shippedAt },
//         { label: "Delivered", value: order.deliveredAt, show: !!order.deliveredAt },
//         { label: "Cancelled", value: order.cancelledAt, show: !!order.cancelledAt },
//         { label: "Return Requested", value: order.returnRequestedAt, show: !!order.returnRequestedAt },
//         { label: "Returned", value: order.returnedAt, show: !!order.returnedAt },
//         { label: "Expected By", value: order.expectedDeliveryAt, show: !!order.expectedDeliveryAt && !order.deliveredAt },
//     ].filter((d) => d.show);

//     return (
//         <div className="min-h-screen bg-gray-50">
//             <div className="max-w-[900px] mx-auto px-4 py-10">

//                 {/* Back */}
//                 <button
//                     onClick={() => navigate("/orders")}
//                     className="flex items-center gap-1.5 text-[12px] text-gray-400
//                         hover:text-[#ee7361] transition-colors bg-transparent border-none
//                         cursor-pointer mb-6 p-0"
//                 >
//                     ← Back to Orders
//                 </button>

//                 {/* Header */}
//                 <div className="flex items-start justify-between flex-wrap gap-3 mb-6">
//                     <div>
//                         <h1 className="text-[20px] font-black uppercase tracking-[2px] text-[#111] m-0">
//                             Order Details
//                         </h1>
//                         <p className="text-[12px] text-gray-400 mt-1 m-0">
//                             {order.orderId ?? order.invoiceNumber} · Placed on {fmt(order.createdAt)}
//                         </p>
//                     </div>
//                     <span className={`text-[11px] font-bold uppercase tracking-widest
//                         px-3 py-1.5 rounded-sm ${STATUS_COLORS[order.status] || "bg-gray-100 text-gray-600"}`}>
//                         {order.status.replace(/_/g, " ")}
//                     </span>
//                 </div>

//                 {/* Order Progress */}
//                 {!isCancelled && (
//                     <div className="bg-white border border-gray-100 rounded-md p-5 mb-5">
//                         <h2 className="text-[12px] font-bold uppercase tracking-widest text-gray-400 mb-5 m-0">
//                             Order Progress
//                         </h2>
//                         <div className="flex items-center justify-between relative">
//                             <div className="absolute top-4 left-0 right-0 h-[2px] bg-gray-100 z-0" />
//                             <div
//                                 className="absolute top-4 left-0 h-[2px] bg-[#ee7361] z-0 transition-all duration-500"
//                                 style={{
//                                     width: currentStep >= 0
//                                         ? `${(currentStep / (ORDER_STEPS.length - 1)) * 100}%`
//                                         : "0%",
//                                 }}
//                             />
//                             {ORDER_STEPS.map((step, idx) => {
//                                 const done = idx <= currentStep;
//                                 return (
//                                     <div key={step} className="flex flex-col items-center gap-2 z-10">
//                                         <div className={`w-8 h-8 rounded-full flex items-center justify-center
//                                             border-2 transition-all
//                                             ${done ? "bg-[#ee7361] border-[#ee7361]" : "bg-white border-gray-200"}`}>
//                                             {done ? (
//                                                 <svg width="12" height="12" viewBox="0 0 24 24" fill="none"
//                                                     stroke="white" strokeWidth="3">
//                                                     <polyline points="20 6 9 17 4 12" />
//                                                 </svg>
//                                             ) : (
//                                                 <div className="w-2 h-2 rounded-full bg-gray-200" />
//                                             )}
//                                         </div>
//                                         <span className={`text-[9px] font-bold uppercase tracking-wide text-center
//                                             ${done ? "text-[#ee7361]" : "text-gray-400"}`}>
//                                             {step}
//                                         </span>
//                                     </div>
//                                 );
//                             })}
//                         </div>
//                     </div>
//                 )}

//                 <div className="flex flex-col lg:flex-row gap-5">

//                     {/* ── LEFT ── */}
//                     <div className="flex-1 flex flex-col gap-5">

//                         {/* Items */}
//                         <div className="bg-white border border-gray-100 rounded-md p-5">
//                             <h2 className="text-[12px] font-bold uppercase tracking-widest text-gray-400 mb-4 m-0">
//                                 Items Ordered
//                             </h2>
//                             <div className="flex flex-col divide-y divide-gray-50">
//                                 {order.items?.map((item) => (
//                                     <div key={item._id} className="flex items-center gap-4 py-3">
//                                         <div className="w-[60px] h-[74px] rounded bg-gray-100 overflow-hidden shrink-0">
//                                             {item.imageUrl
//                                                 ? <img src={item.imageUrl} alt={item.productName}
//                                                     className="w-full h-full object-cover object-top" />
//                                                 : <div className="w-full h-full bg-gray-200" />
//                                             }
//                                         </div>
//                                         <div className="flex-1 min-w-0">
//                                             <p className="text-[13px] font-semibold text-[#111] m-0">
//                                                 {item.productName}
//                                             </p>
//                                             <p className="text-[11px] text-gray-400 mt-0.5 m-0">
//                                                 Size: {item.size} · Colour: {item.colour}
//                                             </p>
//                                             <p className="text-[11px] text-gray-400 m-0">
//                                                 Qty: {item.quantity} × ₹{item.unitPrice?.toLocaleString("en-IN")}
//                                             </p>
//                                         </div>
//                                         <span className="text-[13px] font-bold text-[#111] shrink-0">
//                                             ₹{item.totalPrice?.toLocaleString("en-IN")}
//                                         </span>
//                                     </div>
//                                 ))}
//                             </div>
//                         </div>

//                         {/* ── Delivery Details ── */}
//                         <div className="bg-white border border-gray-100 rounded-md p-5">
//                             <h2 className="text-[12px] font-bold uppercase tracking-widest text-gray-400 mb-4 m-0">
//                                 Delivery Details
//                             </h2>
//                             <div className="flex flex-col">
//                                 {deliveryTimeline.map(({ label, value }, idx) => (
//                                     <div key={label}
//                                         className="flex items-center gap-4 py-2.5 border-b border-gray-50 last:border-0">
//                                         {/* dot + line */}
//                                         <div className="flex flex-col items-center self-stretch">
//                                             <div className={`w-2.5 h-2.5 rounded-full shrink-0 mt-0.5
//                                                 ${idx === 0 ? "bg-[#ee7361]" : "bg-gray-300"}`} />
//                                             {idx < deliveryTimeline.length - 1 && (
//                                                 <div className="w-[1px] flex-1 bg-gray-100 mt-1" />
//                                             )}
//                                         </div>
//                                         <div className="flex justify-between items-center flex-1 pb-1">
//                                             <span className="text-[12px] text-gray-600">{label}</span>
//                                             <span className={`text-[12px] font-semibold
//                                                 ${label === "Expected By" ? "text-[#ee7361]" : "text-[#111]"}`}>
//                                                 {fmt(value)}
//                                             </span>
//                                         </div>
//                                     </div>
//                                 ))}
//                             </div>

//                             {/* Tracking info inside delivery section */}
//                             {order.tracking?.trackingNumber && (
//                                 <div className="mt-4 pt-4 border-t border-gray-100">
//                                     <p className="text-[11px] text-gray-400 uppercase tracking-wide mb-2">
//                                         Tracking
//                                     </p>
//                                     <p className="text-[13px] text-gray-700 m-0">
//                                         <span className="font-semibold">Courier:</span>{" "}
//                                         {order.tracking.courierPartner}
//                                     </p>
//                                     <p className="text-[13px] text-gray-700 mt-1 m-0">
//                                         <span className="font-semibold">Tracking No:</span>{" "}
//                                         {order.tracking.trackingNumber}
//                                     </p>
//                                     {order.tracking.trackingUrl && (
//                                         <a href={order.tracking.trackingUrl} target="_blank" rel="noreferrer"
//                                             className="text-[12px] text-[#ee7361] mt-1 block">
//                                             Track Package →
//                                         </a>
//                                     )}
//                                 </div>
//                             )}
//                         </div>

//                         {/* Shipping Address */}
//                         <div className="bg-white border border-gray-100 rounded-md p-5">
//                             <h2 className="text-[12px] font-bold uppercase tracking-widest text-gray-400 mb-3 m-0">
//                                 Shipping Address
//                             </h2>
//                             {order.shippingAddress && (
//                                 <div className="text-[13px] text-gray-700 leading-relaxed">
//                                     <p className="font-semibold m-0">{order.shippingAddress.fullName}</p>
//                                     <p className="m-0">{order.shippingAddress.line1}</p>
//                                     {order.shippingAddress.line2 && (
//                                         <p className="m-0">{order.shippingAddress.line2}</p>
//                                     )}
//                                     {order.shippingAddress.landmark && (
//                                         <p className="m-0 text-gray-400">Near: {order.shippingAddress.landmark}</p>
//                                     )}
//                                     <p className="m-0">
//                                         {order.shippingAddress.city}, {order.shippingAddress.state} –{" "}
//                                         {order.shippingAddress.pincode}
//                                     </p>
//                                     <p className="m-0">{order.shippingAddress.country}</p>
//                                     <p className="mt-1 m-0 text-gray-500">📞 {order.shippingAddress.phone}</p>
//                                 </div>
//                             )}
//                         </div>

//                         {/* Cancellation / Return reason */}
//                         {order.cancellationReason && (
//                             <div className="bg-red-50 border border-red-100 rounded-md p-4">
//                                 <p className="text-[11px] font-bold uppercase tracking-wide text-red-400 m-0 mb-1">
//                                     Cancellation Reason
//                                 </p>
//                                 <p className="text-[13px] text-red-600 m-0">{order.cancellationReason}</p>
//                             </div>
//                         )}
//                         {order.returnReason && (
//                             <div className="bg-orange-50 border border-orange-100 rounded-md p-4">
//                                 <p className="text-[11px] font-bold uppercase tracking-wide text-orange-400 m-0 mb-1">
//                                     Return Reason
//                                 </p>
//                                 <p className="text-[13px] text-orange-600 m-0">{order.returnReason}</p>
//                             </div>
//                         )}
//                     </div>

//                     {/* ── RIGHT ── */}
//                     <div className="w-full lg:w-[300px] flex flex-col gap-5">

//                         {/* Price Breakdown */}
//                         <div className="bg-white border border-gray-100 rounded-md p-5">
//                             <h2 className="text-[12px] font-bold uppercase tracking-widest text-gray-400 mb-4 m-0">
//                                 Price Details
//                             </h2>
//                             <div className="flex flex-col gap-2.5">
//                                 <div className="flex justify-between text-[12px] text-gray-600">
//                                     <span>Subtotal</span>
//                                     <span>₹{order.subtotal?.toLocaleString("en-IN")}</span>
//                                 </div>
//                                 {order.discountAmount > 0 && (
//                                     <div className="flex justify-between text-[12px] text-green-600">
//                                         <span>Discount {order.couponCode && `(${order.couponCode})`}</span>
//                                         <span>− ₹{order.discountAmount?.toLocaleString("en-IN")}</span>
//                                     </div>
//                                 )}
//                                 <div className="flex justify-between text-[12px] text-gray-600">
//                                     <span>Shipping</span>
//                                     <span>{order.shippingCharge === 0 ? "Free" : `₹${order.shippingCharge}`}</span>
//                                 </div>
//                                 <div className="flex justify-between text-[14px] font-bold text-[#111]
//                                     pt-2.5 border-t border-gray-100 mt-1">
//                                     <span>Total</span>
//                                     <span>₹{order.totalAmount?.toLocaleString("en-IN")}</span>
//                                 </div>
//                             </div>
//                         </div>

//                         {/* Action buttons */}
//                         <div className="flex flex-col gap-2">
//                             {isCancellable && (
//                                 <button onClick={handleCancel} disabled={isCancelling}
//                                     className="w-full py-2.5 border border-red-200 text-red-400
//                                         text-[12px] font-bold uppercase tracking-widest bg-white
//                                         cursor-pointer hover:bg-red-50 transition-colors rounded disabled:opacity-50">
//                                     {isCancelling ? "Cancelling..." : "Cancel Order"}
//                                 </button>
//                             )}
//                             {isReturnable && (
//                                 <button onClick={handleReturn} disabled={isReturning}
//                                     className="w-full py-2.5 border border-gray-300 text-gray-600
//                                         text-[12px] font-bold uppercase tracking-widest bg-white
//                                         cursor-pointer hover:bg-gray-50 transition-colors rounded disabled:opacity-50">
//                                     {isReturning ? "Requesting..." : "Request Return"}
//                                 </button>
//                             )}
//                             <Link to="/"
//                                 className="w-full py-2.5 bg-black text-white text-center
//                                     text-[12px] font-bold uppercase tracking-widest no-underline
//                                     hover:bg-[#ee7361] transition-colors rounded">
//                                 Continue Shopping
//                             </Link>
//                         </div>

//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default OrderDetailPage;

// pages/OrderDetailPage.jsx
import { useParams, Link, useNavigate, useLocation } from "react-router-dom";
import {
    useGetMyOrderByIdMutation,
    useCancelMyOrderMutation,
    useRequestReturnMutation,
} from "./orderApiSlice";
import { useEffect } from "react";

const STATUS_COLORS = {
    pending: "bg-yellow-100 text-yellow-700",
    confirmed: "bg-blue-100 text-blue-700",
    processing: "bg-blue-100 text-blue-700",
    shipped: "bg-purple-100 text-purple-700",
    delivered: "bg-green-100 text-green-700",
    cancelled: "bg-red-100 text-red-700",
    return_requested: "bg-orange-100 text-orange-700",
    returned: "bg-gray-100 text-gray-700",
};

const ORDER_STEPS = ["pending", "confirmed", "processing", "shipped", "delivered"];

const fmt = (date) =>
    date
        ? new Date(date).toLocaleDateString("en-IN", {
            day: "numeric", month: "short", year: "numeric",
        })
        : null;

const fmtFull = (date) =>
    date
        ? new Date(date).toLocaleString("en-IN", {
            day: "numeric", month: "short", year: "numeric",
            hour: "2-digit", minute: "2-digit",
        })
        : null;

const OrderDetailPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const location = useLocation();
    const orderId = location.state?.orderId;

    const [fetchOrder, { data, isLoading, error }] = useGetMyOrderByIdMutation();



    const [cancelOrder, { isLoading: isCancelling }] = useCancelMyOrderMutation();
    const [requestReturn, { isLoading: isReturning }] = useRequestReturnMutation();

    // response: { success, message, data: { order: {...} } }
    const order = data?.data?.order;


    const handleCancel = async () => {
        const reason = window.prompt("Reason for cancellation (optional):");
        if (reason === null) return;
        try {
            const result = await cancelOrder({
                id,
                orderId: order.orderId,
                cancellationReason: reason,
            }).unwrap();

            alert(`Order ${result?.data?.order?.orderId} has been cancelled successfully.`);
        } catch (err) {
            alert(err?.data?.message || "Failed to cancel order");
        }
    };


    useEffect(() => {
        if (id && orderId) {
            fetchOrder({ id, orderId });
        }
    }, [id, orderId])


    const handleReturn = async () => {
        const reason = window.prompt("Reason for return (optional):");
        if (reason === null) return;
        try {
            await requestReturn({
                id,
                orderId: order.orderId,  // ← add this
                returnReason: reason,
            }).unwrap();
        } catch (err) {
            alert(err?.data?.message || "Failed to request return");
        }
    };
    /* ── Loading ── */
    if (isLoading) {
        return (
            <div className="max-w-[900px] mx-auto px-4 py-10 animate-pulse">
                <div className="h-5 bg-gray-200 rounded w-1/4 mb-6" />
                <div className="h-4 bg-gray-200 rounded w-1/3 mb-3" />
                <div className="h-32 bg-gray-200 rounded mb-4" />
                <div className="h-32 bg-gray-200 rounded" />
            </div>
        );
    }

    /* ── Error ── */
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

    // only show rows where the date actually exists in the response
    const deliveryTimeline = [
        { label: "Order Placed", value: order.createdAt, show: !!order.createdAt },
        { label: "Confirmed", value: order.confirmedAt, show: !!order.confirmedAt },
        { label: "Shipped", value: order.shippedAt, show: !!order.shippedAt },
        { label: "Delivered", value: order.deliveredAt, show: !!order.deliveredAt },
        { label: "Cancelled", value: order.cancelledAt, show: !!order.cancelledAt },
        { label: "Return Requested", value: order.returnRequestedAt, show: !!order.returnRequestedAt },
        { label: "Returned", value: order.returnedAt, show: !!order.returnedAt },
        { label: "Expected By", value: order.expectedDeliveryAt, show: !!order.expectedDeliveryAt && !order.deliveredAt },
    ].filter((d) => d.show);

    const addr = order.shippingAddress;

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
                            {order.orderId} · Placed on {fmtFull(order.createdAt)}
                        </p>
                    </div>
                    <span className={`text-[11px] font-bold uppercase tracking-widest
                        px-3 py-1.5 rounded-sm ${STATUS_COLORS[order.status] || "bg-gray-100 text-gray-600"}`}>
                        {order.status.replace(/_/g, " ")}
                    </span>
                </div>

                {/* ── Order Progress bar ── */}
                {!isCancelled && (
                    <div className="bg-white border border-gray-100 rounded-md p-5 mb-5">
                        <h2 className="text-[12px] font-bold uppercase tracking-widest text-gray-400 mb-5 m-0">
                            Order Progress
                        </h2>
                        <div className="flex items-center justify-between relative">
                            <div className="absolute top-4 left-0 right-0 h-[2px] bg-gray-100 z-0" />
                            <div
                                className="absolute top-4 left-0 h-[2px] bg-[#ee7361] z-0 transition-all duration-500"
                                style={{
                                    width: currentStep >= 0
                                        ? `${(currentStep / (ORDER_STEPS.length - 1)) * 100}%`
                                        : "0%",
                                }}
                            />
                            {ORDER_STEPS.map((step, idx) => {
                                const done = idx <= currentStep;
                                return (
                                    <div key={step} className="flex flex-col items-center gap-2 z-10">
                                        <div className={`w-8 h-8 rounded-full flex items-center justify-center
                                            border-2 transition-all
                                            ${done ? "bg-[#ee7361] border-[#ee7361]" : "bg-white border-gray-200"}`}>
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

                    {/* ════ LEFT ════ */}
                    <div className="flex-1 flex flex-col gap-5">

                        {/* ── Items Ordered ── */}
                        <div className="bg-white border border-gray-100 rounded-md p-5">
                            <h2 className="text-[12px] font-bold uppercase tracking-widest text-gray-400 mb-4 m-0">
                                Items Ordered ({order.items?.length})
                            </h2>
                            <div className="flex flex-col divide-y divide-gray-50">
                                {order.items?.map((item) => (
                                    <div key={item._id} className="flex items-center gap-4 py-3">
                                        {/* Image */}
                                        <div className="w-[60px] h-[74px] rounded bg-gray-100 overflow-hidden shrink-0">
                                            {item.imageUrl
                                                ? <img src={item.imageUrl} alt={item.productName}
                                                    className="w-full h-full object-cover object-top" />
                                                : <div className="w-full h-full bg-gray-200" />
                                            }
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
                                            {/* item status badge */}
                                            <span className={`inline-block mt-1 text-[9px] font-bold uppercase
                                                tracking-widest px-2 py-0.5 rounded-sm
                                                ${item.itemStatus === "active" ? "bg-green-100 text-green-700" :
                                                    item.itemStatus === "cancelled" ? "bg-red-100 text-red-600" :
                                                        item.itemStatus === "returned" ? "bg-gray-100 text-gray-600" :
                                                            "bg-orange-100 text-orange-600"}`}>
                                                {item.itemStatus.replace(/_/g, " ")}
                                            </span>
                                        </div>

                                        {/* Total */}
                                        <span className="text-[13px] font-bold text-[#111] shrink-0">
                                            ₹{item.totalPrice?.toLocaleString("en-IN")}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* ── Delivery Details ── */}
                        <div className="bg-white border border-gray-100 rounded-md p-5">
                            <h2 className="text-[12px] font-bold uppercase tracking-widest text-gray-400 mb-4 m-0">
                                Delivery Details
                            </h2>

                            {/* Timeline */}
                            <div className="flex flex-col">
                                {deliveryTimeline.map(({ label, value }, idx) => (
                                    <div key={label}
                                        className="flex items-start gap-4 py-2 border-b border-gray-50 last:border-0">
                                        {/* dot + connector line */}
                                        <div className="flex flex-col items-center self-stretch pt-1">
                                            <div className={`w-2.5 h-2.5 rounded-full shrink-0
                                                ${idx === 0 ? "bg-[#ee7361]"
                                                    : label === "Expected By" ? "bg-[#ee7361] opacity-40"
                                                        : "bg-gray-300"}`}
                                            />
                                            {idx < deliveryTimeline.length - 1 && (
                                                <div className="w-[1px] flex-1 bg-gray-100 mt-1" />
                                            )}
                                        </div>
                                        <div className="flex justify-between items-center flex-1 pb-1">
                                            <span className="text-[12px] text-gray-500">{label}</span>
                                            <span className={`text-[12px] font-semibold
                                                ${label === "Expected By" ? "text-[#ee7361]" : "text-[#111]"}`}>
                                                {fmt(value)}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Tracking info */}
                            {order.tracking?.trackingNumber && (
                                <div className="mt-4 pt-4 border-t border-gray-100 flex flex-col gap-1.5">
                                    <p className="text-[10px] text-gray-400 uppercase tracking-widest m-0 mb-1">
                                        Tracking
                                    </p>
                                    <div className="flex justify-between text-[12px]">
                                        <span className="text-gray-500">Courier</span>
                                        <span className="font-semibold text-[#111]">
                                            {order.tracking.courierPartner}
                                        </span>
                                    </div>
                                    <div className="flex justify-between text-[12px]">
                                        <span className="text-gray-500">Tracking No</span>
                                        <span className="font-semibold text-[#111]">
                                            {order.tracking.trackingNumber}
                                        </span>
                                    </div>
                                    {order.tracking.trackingUrl && (
                                        <a href={order.tracking.trackingUrl} target="_blank" rel="noreferrer"
                                            className="text-[12px] text-[#ee7361] mt-1 self-end">
                                            Track Package →
                                        </a>
                                    )}
                                </div>
                            )}
                        </div>

                        {/* ── Shipping Address ── */}
                        <div className="bg-white border border-gray-100 rounded-md p-5">
                            <h2 className="text-[12px] font-bold uppercase tracking-widest text-gray-400 mb-3 m-0">
                                Shipping Address
                            </h2>
                            {addr && (
                                <div className="text-[13px] text-gray-700 leading-relaxed">
                                    <p className="font-semibold text-[#111] m-0">{addr.fullName}</p>
                                    <p className="m-0 mt-1">{addr.line1}</p>
                                    {addr.line2 && <p className="m-0">{addr.line2}</p>}
                                    {addr.landmark && (
                                        <p className="m-0 text-gray-400 text-[12px]">
                                            Near: {addr.landmark}
                                        </p>
                                    )}
                                    <p className="m-0">
                                        {addr.city}, {addr.state} – {addr.pincode}
                                    </p>
                                    <p className="m-0">{addr.country}</p>
                                    <div className="flex items-center gap-1.5 mt-2">
                                        <span className="text-gray-400">📞</span>
                                        <span className="text-[12px] text-gray-500">{addr.phone}</span>
                                    </div>
                                    {addr.addressType && (
                                        <span className="inline-block mt-2 text-[9px] font-bold uppercase
                                            tracking-widest px-2 py-0.5 bg-gray-100 text-gray-500 rounded-sm">
                                            {addr.addressType}
                                        </span>
                                    )}
                                </div>
                            )}
                        </div>

                        {/* ── Status History ── */}
                        {order.statusHistory?.length > 0 && (
                            <div className="bg-white border border-gray-100 rounded-md p-5">
                                <h2 className="text-[12px] font-bold uppercase tracking-widest text-gray-400 mb-4 m-0">
                                    Status History
                                </h2>
                                <div className="flex flex-col gap-0">
                                    {order.statusHistory.map((entry, idx) => (
                                        <div key={entry._id ?? idx}
                                            className="flex items-start gap-4 py-2 border-b border-gray-50 last:border-0">
                                            <div className="flex flex-col items-center self-stretch pt-1">
                                                <div className="w-2 h-2 rounded-full bg-[#ee7361] shrink-0" />
                                                {idx < order.statusHistory.length - 1 && (
                                                    <div className="w-[1px] flex-1 bg-gray-100 mt-1" />
                                                )}
                                            </div>
                                            <div className="flex-1">
                                                <div className="flex justify-between items-center">
                                                    <span className="text-[12px] font-semibold text-[#111] capitalize">
                                                        {entry.status.replace(/_/g, " ")}
                                                    </span>
                                                    <span className="text-[11px] text-gray-400">
                                                        {fmtFull(entry.changedAt)}
                                                    </span>
                                                </div>
                                                {entry.note && (
                                                    <p className="text-[11px] text-gray-400 m-0 mt-0.5">
                                                        {entry.note}
                                                    </p>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* ── Cancellation / Return reason ── */}
                        {order.cancellationReason && (
                            <div className="bg-red-50 border border-red-100 rounded-md p-4">
                                <p className="text-[11px] font-bold uppercase tracking-wide text-red-400 m-0 mb-1">
                                    Cancellation Reason
                                </p>
                                <p className="text-[13px] text-red-600 m-0">{order.cancellationReason}</p>
                            </div>
                        )}
                        {order.returnReason && (
                            <div className="bg-orange-50 border border-orange-100 rounded-md p-4">
                                <p className="text-[11px] font-bold uppercase tracking-wide text-orange-400 m-0 mb-1">
                                    Return Reason
                                </p>
                                <p className="text-[13px] text-orange-600 m-0">{order.returnReason}</p>
                            </div>
                        )}

                        {/* ── Refund info ── */}
                        {order.refundStatus && order.refundStatus !== "not_applicable" && (
                            <div className="bg-purple-50 border border-purple-100 rounded-md p-4">
                                <p className="text-[11px] font-bold uppercase tracking-wide text-purple-400 m-0 mb-2">
                                    Refund
                                </p>
                                <div className="flex justify-between text-[12px]">
                                    <span className="text-gray-500">Status</span>
                                    <span className="font-semibold text-purple-700 capitalize">
                                        {order.refundStatus.replace(/_/g, " ")}
                                    </span>
                                </div>
                                {order.refundAmount > 0 && (
                                    <div className="flex justify-between text-[12px] mt-1">
                                        <span className="text-gray-500">Amount</span>
                                        <span className="font-semibold text-purple-700">
                                            ₹{order.refundAmount?.toLocaleString("en-IN")}
                                        </span>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>

                    {/* ════ RIGHT ════ */}
                    <div className="w-full lg:w-[300px] flex flex-col gap-5">

                        {/* ── Price Details ── */}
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
                                        <span>
                                            Discount{order.couponCode ? ` (${order.couponCode})` : ""}
                                        </span>
                                        <span>− ₹{order.discountAmount?.toLocaleString("en-IN")}</span>
                                    </div>
                                )}
                                <div className="flex justify-between text-[12px] text-gray-600">
                                    <span>Shipping</span>
                                    <span>
                                        {order.shippingCharge === 0 ? (
                                            <span className="text-green-600 font-semibold">Free</span>
                                        ) : (
                                            `₹${order.shippingCharge}`
                                        )}
                                    </span>
                                </div>
                                <div className="flex justify-between text-[14px] font-bold text-[#111]
                                    pt-2.5 border-t border-gray-100 mt-1">
                                    <span>Total</span>
                                    <span>₹{order.totalAmount?.toLocaleString("en-IN")}</span>
                                </div>
                            </div>
                        </div>

                        {/* ── Coupon info ── */}
                        {order.coupon && (
                            <div className="bg-white border border-gray-100 rounded-md p-5">
                                <h2 className="text-[12px] font-bold uppercase tracking-widest text-gray-400 mb-3 m-0">
                                    Coupon Applied
                                </h2>
                                <div className="flex items-center justify-between">
                                    <span className="text-[13px] font-bold text-green-600 tracking-widest">
                                        {order.coupon.code ?? order.couponCode}
                                    </span>
                                    <span className="text-[12px] text-gray-500">
                                        {order.coupon.discountType === "percentage"
                                            ? `${order.coupon.discountValue}% off`
                                            : `₹${order.coupon.discountValue} off`}
                                    </span>
                                </div>
                            </div>
                        )}

                        {/* ── Action buttons ── */}
                        <div className="flex flex-col gap-2">
                            {isCancellable && (
                                <button onClick={handleCancel} disabled={isCancelling}
                                    className="w-full py-2.5 border border-red-200 text-red-400
                                        text-[12px] font-bold uppercase tracking-widest bg-white
                                        cursor-pointer hover:bg-red-50 transition-colors rounded
                                        disabled:opacity-50">
                                    {isCancelling ? "Cancelling..." : "Cancel Order"}
                                </button>
                            )}
                            {isReturnable && (
                                <button onClick={handleReturn} disabled={isReturning}
                                    className="w-full py-2.5 border border-gray-300 text-gray-600
                                        text-[12px] font-bold uppercase tracking-widest bg-white
                                        cursor-pointer hover:bg-gray-50 transition-colors rounded
                                        disabled:opacity-50">
                                    {isReturning ? "Requesting..." : "Request Return"}
                                </button>
                            )}
                            <Link to="/"
                                className="w-full py-2.5 bg-black text-white text-center
                                    text-[12px] font-bold uppercase tracking-widest no-underline
                                    hover:bg-[#ee7361] transition-colors rounded">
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