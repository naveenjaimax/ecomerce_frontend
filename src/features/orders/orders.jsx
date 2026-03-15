// // pages/MyOrdersPage.jsx
// import { useState } from "react";
// import { Link } from "react-router-dom";
// import {
//   useGetMyOrdersQuery,
//   useCancelMyOrderMutation,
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

// const MyOrdersPage = () => {
//   const [page, setPage] = useState(1);
//   const [statusFilter, setStatusFilter] = useState("");

//   const { data, isLoading, isFetching } = useGetMyOrdersQuery({
//     page,
//     limit: 10,
//     status: statusFilter,
//   });

//   const [cancelOrder, { isLoading: isCancelling }] = useCancelMyOrderMutation();

//   const orders = data?.data?.orders || [];
//   const total = data?.data?.total || 0;
//   const totalPages = data?.data?.totalPages || 1;

//   const handleCancel = async (id) => {
//     if (!window.confirm("Are you sure you want to cancel this order?")) return;
//     try {
//       await cancelOrder(id).unwrap();
//     } catch (err) {
//       alert(err?.data?.message || "Failed to cancel order");
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gray-50">
//       <div className="max-w-[1100px] mx-auto px-4 py-10">

//         {/* Header */}
//         <div className="flex items-center justify-between mb-8 flex-wrap gap-3">
//           <div>
//             <h1 className="text-[22px] font-black uppercase tracking-[3px] text-[#111] m-0">
//               My Orders
//             </h1>
//             <div className="w-[40px] h-[3px] bg-[#ee7361] mt-1.5" />
//             {!isLoading && (
//               <p className="text-[12px] text-gray-400 mt-2 m-0">
//                 {total} order{total !== 1 ? "s" : ""}
//               </p>
//             )}
//           </div>

//           {/* Status filter */}
//           <select
//             value={statusFilter}
//             onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}
//             className="border border-gray-200 rounded px-3 py-2 text-[12px]
//               text-gray-600 outline-none focus:border-[#ee7361]"
//           >
//             <option value="">All Orders</option>
//             <option value="pending">Pending</option>
//             <option value="confirmed">Confirmed</option>
//             <option value="shipped">Shipped</option>
//             <option value="delivered">Delivered</option>
//             <option value="cancelled">Cancelled</option>
//             <option value="return_requested">Return Requested</option>
//             <option value="returned">Returned</option>
//           </select>
//         </div>

//         {/* Loading */}
//         {(isLoading || isFetching) && (
//           <div className="flex flex-col gap-4">
//             {[1, 2, 3].map((i) => (
//               <div key={i} className="bg-white rounded-md p-5 border border-gray-100 animate-pulse">
//                 <div className="h-4 bg-gray-200 rounded w-1/4 mb-3" />
//                 <div className="h-3 bg-gray-200 rounded w-1/3 mb-2" />
//                 <div className="h-3 bg-gray-200 rounded w-1/2" />
//               </div>
//             ))}
//           </div>
//         )}

//         {/* Empty */}
//         {!isLoading && !isFetching && orders.length === 0 && (
//           <div className="flex flex-col items-center justify-center py-20 gap-4">
//             <svg width="56" height="56" viewBox="0 0 24 24" fill="none"
//               stroke="#e5e7eb" strokeWidth="1.2">
//               <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
//               <line x1="3" y1="6" x2="21" y2="6" />
//               <path d="M16 10a4 4 0 0 1-8 0" />
//             </svg>
//             <p className="text-[15px] font-semibold text-gray-500">No orders yet</p>
//             <Link to="/"
//               className="px-6 py-2.5 bg-black text-white text-[12px] font-bold
//                 uppercase tracking-widest no-underline hover:bg-[#ee7361] transition-colors">
//               Start Shopping
//             </Link>
//           </div>
//         )}

//         {/* Orders list */}
//         {!isLoading && orders.length > 0 && (
//           <div className="flex flex-col gap-4">
//             {orders.map((order) => (
//               <div key={order._id}
//                 className="bg-white rounded-md border border-gray-100 overflow-hidden">

//                 {/* Order header */}
//                 <div className="flex items-center justify-between px-5 py-4
//                   border-b border-gray-100 flex-wrap gap-3">
//                   <div className="flex flex-col gap-0.5">
//                     <span className="text-[12px] font-bold text-[#111]">
//                       {order.invoiceNumber}
//                     </span>
//                     <span className="text-[11px] text-gray-400">
//                       {new Date(order.createdAt).toLocaleDateString("en-IN", {
//                         day: "numeric", month: "short", year: "numeric"
//                       })}
//                     </span>
//                   </div>

//                   <div className="flex items-center gap-3">
//                     {/* Status badge */}
//                     <span className={`text-[10px] font-bold uppercase tracking-widest
//                       px-2.5 py-1 rounded-sm ${STATUS_COLORS[order.status] || "bg-gray-100 text-gray-600"}`}>
//                       {order.status.replace("_", " ")}
//                     </span>

//                     {/* View details */}
//                     <Link
//                       to={`/orders/${order._id}`}
//                       className="text-[11px] font-bold text-[#ee7361] no-underline
//                         hover:underline"
//                     >
//                       View Details →
//                     </Link>
//                   </div>
//                 </div>

//                 {/* Order items preview */}
//                 <div className="px-5 py-4 flex items-center gap-4 flex-wrap">
//                   {/* Image thumbnails */}
//                   <div className="flex gap-2">
//                     {order.items?.slice(0, 3).map((item, idx) => (
//                       <div key={idx}
//                         className="w-[52px] h-[64px] rounded bg-gray-100 overflow-hidden shrink-0">
//                         {item.imageUrl ? (
//                           <img src={item.imageUrl} alt={item.productName}
//                             className="w-full h-full object-cover object-top" />
//                         ) : (
//                           <div className="w-full h-full bg-gray-200" />
//                         )}
//                       </div>
//                     ))}
//                     {order.items?.length > 3 && (
//                       <div className="w-[52px] h-[64px] rounded bg-gray-100
//                         flex items-center justify-center text-[11px] font-bold text-gray-500">
//                         +{order.items.length - 3}
//                       </div>
//                     )}
//                   </div>

//                   {/* Order info */}
//                   <div className="flex flex-col gap-1">
//                     <span className="text-[12px] text-gray-600">
//                       {order.items?.length} item{order.items?.length > 1 ? "s" : ""}
//                     </span>
//                     <span className="text-[14px] font-bold text-[#111]">
//                       ₹{order.totalAmount?.toLocaleString("en-IN")}
//                     </span>
//                     <span className="text-[11px] text-gray-400 capitalize">
//                       {order.paymentMethod} · {order.paymentStatus}
//                     </span>
//                   </div>

//                   {/* Tracking info */}
//                   {order.trackingNumber && (
//                     <div className="ml-auto text-right">
//                       <p className="text-[10px] text-gray-400 uppercase tracking-wide m-0">
//                         Tracking
//                       </p>
//                       <p className="text-[12px] font-semibold text-[#111] m-0">
//                         {order.trackingNumber}
//                       </p>
//                       <p className="text-[11px] text-gray-400 m-0">
//                         {order.courierPartner}
//                       </p>
//                     </div>
//                   )}
//                 </div>

//                 {/* Action buttons */}
//                 {["pending", "confirmed"].includes(order.status) && (
//                   <div className="px-5 pb-4 flex gap-3">
//                     <button
//                       onClick={() => handleCancel(order._id)}
//                       disabled={isCancelling}
//                       className="text-[11px] font-bold uppercase tracking-widest text-red-400
//                         border border-red-200 bg-transparent px-4 py-2 cursor-pointer
//                         hover:bg-red-50 transition-colors rounded disabled:opacity-50"
//                     >
//                       Cancel Order
//                     </button>
//                   </div>
//                 )}

//               </div>
//             ))}
//           </div>
//         )}

//         {/* Pagination */}
//         {totalPages > 1 && (
//           <div className="flex items-center justify-center gap-2 mt-8">
//             <button
//               onClick={() => setPage((p) => Math.max(1, p - 1))}
//               disabled={page === 1}
//               className="px-4 py-2 border border-gray-200 text-[12px] font-semibold
//                 text-gray-600 bg-white cursor-pointer hover:border-gray-400
//                 disabled:opacity-40 disabled:cursor-not-allowed rounded"
//             >
//               ← Prev
//             </button>
//             <span className="text-[12px] text-gray-500">
//               Page {page} of {totalPages}
//             </span>
//             <button
//               onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
//               disabled={page === totalPages}
//               className="px-4 py-2 border border-gray-200 text-[12px] font-semibold
//                 text-gray-600 bg-white cursor-pointer hover:border-gray-400
//                 disabled:opacity-40 disabled:cursor-not-allowed rounded"
//             >
//               Next →
//             </button>
//           </div>
//         )}

//       </div>
//     </div>
//   );
// };

// export default MyOrdersPage;

// pages/MyOrdersPage.jsx
import { useState } from "react";
import { Link } from "react-router-dom";
import {
    useGetMyOrdersQuery,
    useCancelMyOrderMutation,
} from "./orderApiSlice";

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

const MyOrdersPage = () => {
    const [page, setPage] = useState(1);
    const [statusFilter, setStatusFilter] = useState("");

    const { data, isLoading, isFetching } = useGetMyOrdersQuery({
        page,
        limit: 10,
        ...(statusFilter && { status: statusFilter }),
    });

    const [cancelOrder, { isLoading: isCancelling }] = useCancelMyOrderMutation();

    // response shape: { success, message, data: { total, page, totalPages, orders } }
    const orders = data?.data?.orders ?? [];
    const total = data?.data?.total ?? 0;
    const totalPages = data?.data?.totalPages ?? 1;

    const handleCancel = async (id) => {
        const reason = window.prompt("Reason for cancellation (optional):");
        if (reason === null) return; // user pressed Cancel
        try {
            await cancelOrder({ id, cancellationReason: reason }).unwrap();
        } catch (err) {
            alert(err?.data?.message || "Failed to cancel order");
        }
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <div className="max-w-[1100px] mx-auto px-4 py-10">

                {/* Header */}
                <div className="flex items-center justify-between mb-8 flex-wrap gap-3">
                    <div>
                        <h1 className="text-[22px] font-black uppercase tracking-[3px] text-[#111] m-0">
                            My Orders
                        </h1>
                        <div className="w-[40px] h-[3px] bg-[#ee7361] mt-1.5" />
                        {!isLoading && (
                            <p className="text-[12px] text-gray-400 mt-2 m-0">
                                {total} order{total !== 1 ? "s" : ""}
                            </p>
                        )}
                    </div>

                    {/* Status filter */}
                    <select
                        value={statusFilter}
                        onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}
                        className="border border-gray-200 rounded px-3 py-2 text-[12px]
              text-gray-600 outline-none focus:border-[#ee7361]"
                    >
                        <option value="">All Orders</option>
                        <option value="pending">Pending</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="shipped">Shipped</option>
                        <option value="delivered">Delivered</option>
                        <option value="cancelled">Cancelled</option>
                        <option value="return_requested">Return Requested</option>
                        <option value="returned">Returned</option>
                    </select>
                </div>

                {/* Loading skeleton */}
                {(isLoading || isFetching) && (
                    <div className="flex flex-col gap-4">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="bg-white rounded-md p-5 border border-gray-100 animate-pulse">
                                <div className="h-4 bg-gray-200 rounded w-1/4 mb-3" />
                                <div className="h-3 bg-gray-200 rounded w-1/3 mb-2" />
                                <div className="h-3 bg-gray-200 rounded w-1/2" />
                            </div>
                        ))}
                    </div>
                )}

                {/* Empty */}
                {!isLoading && !isFetching && orders.length === 0 && (
                    <div className="flex flex-col items-center justify-center py-20 gap-4">
                        <svg width="56" height="56" viewBox="0 0 24 24" fill="none"
                            stroke="#e5e7eb" strokeWidth="1.2">
                            <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                            <line x1="3" y1="6" x2="21" y2="6" />
                            <path d="M16 10a4 4 0 0 1-8 0" />
                        </svg>
                        <p className="text-[15px] font-semibold text-gray-500">No orders yet</p>
                        <Link to="/"
                            className="px-6 py-2.5 bg-black text-white text-[12px] font-bold
                uppercase tracking-widest no-underline hover:bg-[#ee7361] transition-colors">
                            Start Shopping
                        </Link>
                    </div>
                )}

                {/* Orders list */}
                {!isLoading && orders.length > 0 && (
                    <div className="flex flex-col gap-4">
                        {orders.map((order) => (
                            <div key={order._id}
                                className="bg-white rounded-md border border-gray-100 overflow-hidden">

                                {/* Order header */}
                                <div className="flex items-center justify-between px-5 py-4
                  border-b border-gray-100 flex-wrap gap-3">
                                    <div className="flex flex-col gap-0.5">
                                        <span className="text-[12px] font-bold text-[#111]">
                                            {order.orderId ?? order.invoiceNumber}
                                        </span>
                                        <span className="text-[11px] text-gray-400">
                                            {new Date(order.createdAt).toLocaleDateString("en-IN", {
                                                day: "numeric", month: "short", year: "numeric",
                                            })}
                                        </span>
                                    </div>

                                    <div className="flex items-center gap-3">
                                        <span className={`text-[10px] font-bold uppercase tracking-widest
                      px-2.5 py-1 rounded-sm ${STATUS_COLORS[order.status] || "bg-gray-100 text-gray-600"}`}>
                                            {order.status.replace(/_/g, " ")}
                                        </span>
                                        <Link to={`/orders/${order._id}`} state={{ orderId: order.orderId }}>
                                            View Details →
                                        </Link>
                                    </div>
                                </div>

                                {/* Items preview */}
                                <div className="px-5 py-4 flex items-center gap-4 flex-wrap">
                                    <div className="flex gap-2">
                                        {order.items?.slice(0, 3).map((item, idx) => (
                                            <div key={idx}
                                                className="w-[52px] h-[64px] rounded bg-gray-100 overflow-hidden shrink-0">
                                                {item.imageUrl
                                                    ? <img src={item.imageUrl} alt={item.productName}
                                                        className="w-full h-full object-cover object-top" />
                                                    : <div className="w-full h-full bg-gray-200" />
                                                }
                                            </div>
                                        ))}
                                        {order.items?.length > 3 && (
                                            <div className="w-[52px] h-[64px] rounded bg-gray-100
                        flex items-center justify-center text-[11px] font-bold text-gray-500">
                                                +{order.items.length - 3}
                                            </div>
                                        )}
                                    </div>

                                    <div className="flex flex-col gap-1">
                                        <span className="text-[12px] text-gray-600">
                                            {order.items?.length} item{order.items?.length > 1 ? "s" : ""}
                                        </span>
                                        <span className="text-[14px] font-bold text-[#111]">
                                            ₹{order.totalAmount?.toLocaleString("en-IN")}
                                        </span>
                                    </div>

                                    {/* Tracking — now nested: order.tracking.trackingNumber */}
                                    {order.tracking?.trackingNumber && (
                                        <div className="ml-auto text-right">
                                            <p className="text-[10px] text-gray-400 uppercase tracking-wide m-0">Tracking</p>
                                            <p className="text-[12px] font-semibold text-[#111] m-0">
                                                {order.tracking.trackingNumber}
                                            </p>
                                            <p className="text-[11px] text-gray-400 m-0">
                                                {order.tracking.courierPartner}
                                            </p>
                                        </div>
                                    )}
                                </div>

                                {/* Cancel button */}
                                {["pending", "confirmed"].includes(order.status) && (
                                    <div className="px-5 pb-4 flex gap-3">
                                        <button
                                            onClick={() => handleCancel(order._id)}
                                            disabled={isCancelling}
                                            className="text-[11px] font-bold uppercase tracking-widest text-red-400
                        border border-red-200 bg-transparent px-4 py-2 cursor-pointer
                        hover:bg-red-50 transition-colors rounded disabled:opacity-50"
                                        >
                                            Cancel Order
                                        </button>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                )}

                {/* Pagination */}
                {totalPages > 1 && (
                    <div className="flex items-center justify-center gap-2 mt-8">
                        <button
                            onClick={() => setPage((p) => Math.max(1, p - 1))}
                            disabled={page === 1}
                            className="px-4 py-2 border border-gray-200 text-[12px] font-semibold
                text-gray-600 bg-white cursor-pointer hover:border-gray-400
                disabled:opacity-40 disabled:cursor-not-allowed rounded"
                        >
                            ← Prev
                        </button>
                        <span className="text-[12px] text-gray-500">Page {page} of {totalPages}</span>
                        <button
                            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                            disabled={page === totalPages}
                            className="px-4 py-2 border border-gray-200 text-[12px] font-semibold
                text-gray-600 bg-white cursor-pointer hover:border-gray-400
                disabled:opacity-40 disabled:cursor-not-allowed rounded"
                        >
                            Next →
                        </button>
                    </div>
                )}

            </div>
        </div>
    );
};

export default MyOrdersPage;