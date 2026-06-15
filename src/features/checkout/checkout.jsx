// // // pages/CheckoutPage.jsx
// // import { useState } from "react";
// // import { useNavigate, Link } from "react-router-dom";
// // import { useGetCartQuery } from "../addtoCart/addtocartapislice";
// // import { usePlaceOrderMutation } from "../orders/orderapislice";

// // const CheckoutPage = () => {
// //   const navigate = useNavigate();
// //   const { data: cartData, isLoading: cartLoading } = useGetCartQuery();
// //   const [placeOrder, { isLoading: isPlacing }] = usePlaceOrderMutation();

// //   const cart = cartData?.data || {};
// //   const items = cart.items || [];
// //   const subtotal = cart.subtotal || 0;
// //   const discountAmount = cart.discountAmount || 0;
// //   const shippingCharge = subtotal - discountAmount >= 999 ? 0 : 99;
// //   const total = subtotal - discountAmount + shippingCharge;

// //   const [paymentMethod, setPaymentMethod] = useState("cod");
// //   const [error, setError] = useState("");

// //   const [address, setAddress] = useState({
// //     fullName: "",
// //     phone: "",
// //     line1: "",
// //     line2: "",
// //     city: "",
// //     state: "",
// //     pincode: "",
// //     country: "India",
// //   });

// //   const handleChange = (e) => {
// //     setAddress((prev) => ({ ...prev, [e.target.name]: e.target.value }));
// //   };

// //   const handleSubmit = async (e) => {
// //     e.preventDefault();
// //     setError("");

// //     const required = ["fullName", "phone", "line1", "city", "state", "pincode"];
// //     for (const field of required) {
// //       if (!address[field].trim()) {
// //         setError(`Please fill in ${field}`);
// //         return;
// //       }
// //     }

// //     try {
// //       const result = await placeOrder({
// //         shippingAddress: address,
// //         paymentMethod,
// //       }).unwrap();

// //       navigate(`/orders/${result.data.order._id}`, {
// //         state: { success: true },
// //       });
// //     } catch (err) {
// //       setError(err?.data?.message || "Failed to place order. Try again.");
// //     }
// //   };

// //   if (cartLoading) {
// //     return (
// //       <div className="min-h-screen flex items-center justify-center">
// //         <div className="w-8 h-8 border-2 border-[#ee7361] border-t-transparent rounded-full animate-spin" />
// //       </div>
// //     );
// //   }

// //   if (items.length === 0) {
// //     return (
// //       <div className="min-h-screen flex flex-col items-center justify-center gap-4">
// //         <p className="text-[15px] text-gray-500 font-medium">Your cart is empty</p>
// //         <Link to="/"
// //           className="px-6 py-2.5 bg-black text-white text-[12px] font-bold
// //             uppercase tracking-widest no-underline hover:bg-[#ee7361] transition-colors">
// //           Shop Now
// //         </Link>
// //       </div>
// //     );
// //   }

// //   return (
// //     <div className="min-h-screen bg-gray-50">
// //       <div className="max-w-[1100px] mx-auto px-4 py-10">

// //         {/* Heading */}
// //         <h1 className="text-[22px] font-black uppercase tracking-[3px] text-[#111] mb-8 m-0">
// //           Checkout
// //         </h1>

// //         <form onSubmit={handleSubmit}>
// //           <div className="flex flex-col lg:flex-row gap-8">

// //             {/* ── LEFT — Address + Payment ── */}
// //             <div className="flex-1 flex flex-col gap-6">

// //               {/* Shipping Address */}
// //               <div className="bg-white p-6 border border-gray-100 rounded-md">
// //                 <h2 className="text-[14px] font-bold uppercase tracking-widest text-[#111] mb-5 m-0">
// //                   Shipping Address
// //                 </h2>

// //                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
// //                   {[
// //                     { name: "fullName",  label: "Full Name*",      span: true },
// //                     { name: "phone",     label: "Phone Number*",   span: false },
// //                     { name: "line1",     label: "Address Line 1*", span: true },
// //                     { name: "line2",     label: "Address Line 2",  span: true },
// //                     { name: "city",      label: "City*",           span: false },
// //                     { name: "state",     label: "State*",          span: false },
// //                     { name: "pincode",   label: "Pincode*",        span: false },
// //                     { name: "country",   label: "Country",         span: false },
// //                   ].map(({ name, label, span }) => (
// //                     <div key={name} className={span ? "sm:col-span-2" : ""}>
// //                       <label className="text-[11px] font-bold uppercase tracking-wide
// //                         text-gray-400 mb-1 block">
// //                         {label}
// //                       </label>
// //                       <input
// //                         name={name}
// //                         value={address[name]}
// //                         onChange={handleChange}
// //                         placeholder={label.replace("*", "")}
// //                         className="w-full border border-gray-200 rounded px-3 py-2.5
// //                           text-[13px] text-[#111] outline-none
// //                           focus:border-[#ee7361] transition-colors"
// //                       />
// //                     </div>
// //                   ))}
// //                 </div>
// //               </div>

// //               {/* Payment Method */}
// //               <div className="bg-white p-6 border border-gray-100 rounded-md">
// //                 <h2 className="text-[14px] font-bold uppercase tracking-widest text-[#111] mb-5 m-0">
// //                   Payment Method
// //                 </h2>

// //                 <div className="flex flex-col gap-3">
// //                   {[
// //                     { value: "cod",    label: "Cash on Delivery",  desc: "Pay when your order arrives" },
// //                     { value: "online", label: "Online Payment",    desc: "UPI, Cards, Net Banking" },
// //                   ].map(({ value, label, desc }) => (
// //                     <label
// //                       key={value}
// //                       className={`flex items-center gap-3 p-4 border rounded-md cursor-pointer
// //                         transition-colors
// //                         ${paymentMethod === value
// //                           ? "border-[#ee7361] bg-[#fff5f3]"
// //                           : "border-gray-200 hover:border-gray-300"
// //                         }`}
// //                     >
// //                       <input
// //                         type="radio"
// //                         name="paymentMethod"
// //                         value={value}
// //                         checked={paymentMethod === value}
// //                         onChange={() => setPaymentMethod(value)}
// //                         className="accent-[#ee7361]"
// //                       />
// //                       <div>
// //                         <p className="text-[13px] font-semibold text-[#111] m-0">{label}</p>
// //                         <p className="text-[11px] text-gray-400 m-0">{desc}</p>
// //                       </div>
// //                     </label>
// //                   ))}
// //                 </div>
// //               </div>

// //             </div>

// //             {/* ── RIGHT — Order Summary ── */}
// //             <div className="w-full lg:w-[360px] flex flex-col gap-4">

// //               {/* Items */}
// //               <div className="bg-white p-5 border border-gray-100 rounded-md">
// //                 <h2 className="text-[14px] font-bold uppercase tracking-widest text-[#111] mb-4 m-0">
// //                   Order Summary ({items.length} item{items.length > 1 ? "s" : ""})
// //                 </h2>

// //                 <div className="flex flex-col divide-y divide-gray-50">
// //                   {items.map((item) => (
// //                     <div key={item._id} className="flex items-center gap-3 py-3">
// //                       <div className="w-[52px] h-[64px] bg-gray-100 rounded overflow-hidden shrink-0">
// //                         {item.imageUrl ? (
// //                           <img src={item.imageUrl} alt={item.productName}
// //                             className="w-full h-full object-cover object-top" />
// //                         ) : (
// //                           <div className="w-full h-full bg-gray-200" />
// //                         )}
// //                       </div>
// //                       <div className="flex-1 min-w-0">
// //                         <p className="text-[12px] font-semibold text-[#111] truncate m-0">
// //                           {item.productName}
// //                         </p>
// //                         <p className="text-[11px] text-gray-400 m-0">
// //                           {item.size} · {item.colour} · Qty: {item.quantity}
// //                         </p>
// //                         <p className="text-[12px] font-bold text-[#111] mt-0.5 m-0">
// //                           ₹{(item.price * item.quantity).toLocaleString("en-IN")}
// //                         </p>
// //                       </div>
// //                     </div>
// //                   ))}
// //                 </div>

// //                 {/* Totals */}
// //                 <div className="flex flex-col gap-2 mt-4 pt-4 border-t border-gray-100">
// //                   <div className="flex justify-between text-[12px] text-gray-600">
// //                     <span>Subtotal</span>
// //                     <span>₹{subtotal.toLocaleString("en-IN")}</span>
// //                   </div>
// //                   {discountAmount > 0 && (
// //                     <div className="flex justify-between text-[12px] text-green-600">
// //                       <span>Discount</span>
// //                       <span>− ₹{discountAmount.toLocaleString("en-IN")}</span>
// //                     </div>
// //                   )}
// //                   <div className="flex justify-between text-[12px] text-gray-600">
// //                     <span>Shipping</span>
// //                     <span>{shippingCharge === 0 ? "Free" : `₹${shippingCharge}`}</span>
// //                   </div>
// //                   <div className="flex justify-between text-[14px] font-bold text-[#111]
// //                     pt-2 border-t border-gray-100 mt-1">
// //                     <span>Total</span>
// //                     <span>₹{total.toLocaleString("en-IN")}</span>
// //                   </div>
// //                 </div>
// //               </div>

// //               {/* Error */}
// //               {error && (
// //                 <div className="bg-red-50 border border-red-200 text-red-600
// //                   text-[12px] px-4 py-3 rounded">
// //                   {error}
// //                 </div>
// //               )}

// //               {/* Place Order button */}
// //               <button
// //                 type="submit"
// //                 disabled={isPlacing}
// //                 className="w-full h-[48px] bg-black text-white text-[13px] font-bold
// //                   uppercase tracking-widest border-none cursor-pointer
// //                   hover:bg-[#ee7361] transition-colors disabled:opacity-60
// //                   disabled:cursor-not-allowed"
// //               >
// //                 {isPlacing ? "Placing Order..." : "Place Order"}
// //               </button>

// //               <Link to="/cart"
// //                 className="text-center text-[11px] text-gray-400 no-underline
// //                   hover:text-[#ee7361] transition-colors">
// //                 ← Back to Cart
// //               </Link>

// //             </div>
// //           </div>
// //         </form>
// //       </div>
// //     </div>
// //   );
// // };

// // export default CheckoutPage;


// // pages/CheckoutPage.jsx
// import { useState } from "react";
// import { useNavigate, Link } from "react-router-dom";
// import { useGetCartQuery } from "../addtoCart/addtocartapislice";
// import { usePlaceOrderMutation } from "../orders/orderApiSlice";

// const CheckoutPage = () => {
//     const navigate = useNavigate();
//     const { data: cartData, isLoading: cartLoading } = useGetCartQuery();
//     const [placeOrder, { isLoading: isPlacing }] = usePlaceOrderMutation();

//     // cart response shape: { data: { items, subtotal, discountAmount, ... } }
//     const cart = cartData?.data ?? {};
//     const items = cart.items ?? [];
//     const subtotal = cart.subtotal ?? 0;
//     const discountAmount = cart.discountAmount ?? 0;
//     const shippingCharge = subtotal - discountAmount >= 999 ? 0 : 99;
//     const total = subtotal - discountAmount + shippingCharge;

//     const [error, setError] = useState("");

//     const [address, setAddress] = useState({
//         fullName: "",
//         phone: "",
//         line1: "",
//         line2: "",
//         city: "",
//         state: "",
//         pincode: "",
//         country: "India",
//         landmark: "",
//         addressType: "home",
//     });

//     const handleChange = (e) => {
//         setAddress((prev) => ({ ...prev, [e.target.name]: e.target.value }));
//     };

//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         setError("");

//         const required = ["fullName", "phone", "line1", "city", "state", "pincode"];
//         for (const field of required) {
//             if (!address[field].trim()) {
//                 setError(`Please fill in ${field}`);
//                 return;
//             }
//         }

//         try {
//             // only shippingAddress — paymentMethod is commented out in schema
//             const result = await placeOrder({
//                 shippingAddress: address,
//             }).unwrap();

//             navigate(`/orders/${result.data.order._id}`, {
//                 state: { success: true },
//             });
//         } catch (err) {
//             setError(err?.data?.message || "Failed to place order. Try again.");
//         }
//     };

//     if (cartLoading) {
//         return (
//             <div className="min-h-screen flex items-center justify-center">
//                 <div className="w-8 h-8 border-2 border-[#ee7361] border-t-transparent rounded-full animate-spin" />
//             </div>
//         );
//     }

//     if (items.length === 0) {
//         return (
//             <div className="min-h-screen flex flex-col items-center justify-center gap-4">
//                 <p className="text-[15px] text-gray-500 font-medium">Your cart is empty</p>
//                 <Link to="/"
//                     className="px-6 py-2.5 bg-black text-white text-[12px] font-bold
//             uppercase tracking-widest no-underline hover:bg-[#ee7361] transition-colors">
//                     Shop Now
//                 </Link>
//             </div>
//         );
//     }

//     return (
//         <div className="min-h-screen bg-gray-50">
//             <div className="max-w-[1100px] mx-auto px-4 py-10">

//                 <h1 className="text-[22px] font-black uppercase tracking-[3px] text-[#111] mb-8 m-0">
//                     Checkout
//                 </h1>

//                 <form onSubmit={handleSubmit}>
//                     <div className="flex flex-col lg:flex-row gap-8">

//                         {/* ── LEFT — Address ── */}
//                         <div className="flex-1 flex flex-col gap-6">
//                             <div className="bg-white p-6 border border-gray-100 rounded-md">
//                                 <h2 className="text-[14px] font-bold uppercase tracking-widest text-[#111] mb-5 m-0">
//                                     Shipping Address
//                                 </h2>

//                                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                                     {[
//                                         { name: "fullName", label: "Full Name*", span: true },
//                                         { name: "phone", label: "Phone Number*", span: false },
//                                         { name: "line1", label: "Address Line 1*", span: true },
//                                         { name: "line2", label: "Address Line 2", span: true },
//                                         { name: "city", label: "City*", span: false },
//                                         { name: "state", label: "State*", span: false },
//                                         { name: "pincode", label: "Pincode*", span: false },
//                                         { name: "country", label: "Country", span: false },
//                                         { name: "landmark", label: "Landmark", span: true },
//                                     ].map(({ name, label, span }) => (
//                                         <div key={name} className={span ? "sm:col-span-2" : ""}>
//                                             <label className="text-[11px] font-bold uppercase tracking-wide
//                         text-gray-400 mb-1 block">
//                                                 {label}
//                                             </label>
//                                             <input
//                                                 name={name}
//                                                 value={address[name]}
//                                                 onChange={handleChange}
//                                                 placeholder={label.replace("*", "")}
//                                                 className="w-full border border-gray-200 rounded px-3 py-2.5
//                           text-[13px] text-[#111] outline-none
//                           focus:border-[#ee7361] transition-colors"
//                                             />
//                                         </div>
//                                     ))}

//                                     {/* Address Type */}
//                                     <div>
//                                         <label className="text-[11px] font-bold uppercase tracking-wide
//                       text-gray-400 mb-1 block">
//                                             Address Type
//                                         </label>
//                                         <select
//                                             name="addressType"
//                                             value={address.addressType}
//                                             onChange={handleChange}
//                                             className="w-full border border-gray-200 rounded px-3 py-2.5
//                         text-[13px] text-[#111] outline-none
//                         focus:border-[#ee7361] transition-colors"
//                                         >
//                                             <option value="home">Home</option>
//                                             <option value="work">Work</option>
//                                             <option value="other">Other</option>
//                                         </select>
//                                     </div>
//                                 </div>
//                             </div>
//                         </div>

//                         {/* ── RIGHT — Order Summary ── */}
//                         <div className="w-full lg:w-[360px] flex flex-col gap-4">

//                             <div className="bg-white p-5 border border-gray-100 rounded-md">
//                                 <h2 className="text-[14px] font-bold uppercase tracking-widest text-[#111] mb-4 m-0">
//                                     Order Summary ({items.length} item{items.length > 1 ? "s" : ""})
//                                 </h2>

//                                 <div className="flex flex-col divide-y divide-gray-50">
//                                     {items.map((item) => (
//                                         <div key={item._id} className="flex items-center gap-3 py-3">
//                                             <div className="w-[52px] h-[64px] bg-gray-100 rounded overflow-hidden shrink-0">
//                                                 {item.imageUrl
//                                                     ? <img src={item.imageUrl} alt={item.productName}
//                                                         className="w-full h-full object-cover object-top" />
//                                                     : <div className="w-full h-full bg-gray-200" />
//                                                 }
//                                             </div>
//                                             <div className="flex-1 min-w-0">
//                                                 <p className="text-[12px] font-semibold text-[#111] truncate m-0">
//                                                     {item.productName}
//                                                 </p>
//                                                 <p className="text-[11px] text-gray-400 m-0">
//                                                     {item.size} · {item.colour} · Qty: {item.quantity}
//                                                 </p>
//                                                 <p className="text-[12px] font-bold text-[#111] mt-0.5 m-0">
//                                                     ₹{(item.price * item.quantity).toLocaleString("en-IN")}
//                                                 </p>
//                                             </div>
//                                         </div>
//                                     ))}
//                                 </div>

//                                 {/* Totals */}
//                                 <div className="flex flex-col gap-2 mt-4 pt-4 border-t border-gray-100">
//                                     <div className="flex justify-between text-[12px] text-gray-600">
//                                         <span>Subtotal</span>
//                                         <span>₹{subtotal.toLocaleString("en-IN")}</span>
//                                     </div>
//                                     {discountAmount > 0 && (
//                                         <div className="flex justify-between text-[12px] text-green-600">
//                                             <span>Discount</span>
//                                             <span>− ₹{discountAmount.toLocaleString("en-IN")}</span>
//                                         </div>
//                                     )}
//                                     <div className="flex justify-between text-[12px] text-gray-600">
//                                         <span>Shipping</span>
//                                         <span>{shippingCharge === 0 ? "Free" : `₹${shippingCharge}`}</span>
//                                     </div>
//                                     <div className="flex justify-between text-[14px] font-bold text-[#111]
//                     pt-2 border-t border-gray-100 mt-1">
//                                         <span>Total</span>
//                                         <span>₹{total.toLocaleString("en-IN")}</span>
//                                     </div>
//                                 </div>
//                             </div>

//                             {/* Error */}
//                             {error && (
//                                 <div className="bg-red-50 border border-red-200 text-red-600
//                   text-[12px] px-4 py-3 rounded">
//                                     {error}
//                                 </div>
//                             )}

//                             {/* Place Order */}
//                             <button
//                                 type="submit"
//                                 disabled={isPlacing}
//                                 className="w-full h-[48px] bg-black text-white text-[13px] font-bold
//                   uppercase tracking-widest border-none cursor-pointer
//                   hover:bg-[#ee7361] transition-colors disabled:opacity-60
//                   disabled:cursor-not-allowed"
//                             >
//                                 {isPlacing ? "Placing Order..." : "Place Order"}
//                             </button>

//                             <Link to="/cart"
//                                 className="text-center text-[11px] text-gray-400 no-underline
//                   hover:text-[#ee7361] transition-colors">
//                                 ← Back to Cart
//                             </Link>
//                         </div>
//                     </div>
//                 </form>
//             </div>
//         </div>
//     );
// };

// export default CheckoutPage;


// pages/CheckoutPage.jsx
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useGetCartQuery } from "../addtoCart/addtocartapislice";
import { usePlaceOrderMutation } from "../orders/orderApiSlice";
import { useInitiatePaymentMutation } from "./Paymentapislice"

const CheckoutPage = () => {
    const navigate = useNavigate();
    const { data: cartData, isLoading: cartLoading } = useGetCartQuery();
    const [placeOrder, { isLoading: isPlacing }] = usePlaceOrderMutation();
    const [initiatePayment, { isLoading: isInitiating }] = useInitiatePaymentMutation();

    const cart = cartData?.data ?? {};
    const items = cart.items ?? [];
    const subtotal = cart.subtotal ?? 0;
    const discountAmount = cart.discountAmount ?? 0;
    const shippingCharge = subtotal - discountAmount >= 999 ? 0 : 99;
    const total = subtotal - discountAmount + shippingCharge;

    const [error, setError] = useState("");
    const [showPaymentModal, setShowPaymentModal] = useState(false);
    const [placedOrderId, setPlacedOrderId] = useState(null);
    const [paymentMethod, setPaymentMethod] = useState(""); // "cod" | "online"

    const [address, setAddress] = useState({
        fullName: "",
        phone: "",
        line1: "",
        line2: "",
        city: "",
        state: "",
        pincode: "",
        country: "India",
        landmark: "",
        addressType: "home",
    });

    const handleChange = (e) => {
        setAddress((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    // ── Step 1: Validate address → place order → show payment modal ──
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        const required = ["fullName", "phone", "line1", "city", "state", "pincode"];
        for (const field of required) {
            if (!address[field].trim()) {
                setError(`Please fill in ${field}`);
                return;
            }
        }

        try {
            const result = await placeOrder({ shippingAddress: address }).unwrap();
            const orderId = result.data.order.orderId;
            setPlacedOrderId(orderId);
            setShowPaymentModal(true);   // ← open payment method modal
        } catch (err) {
            setError(err?.data?.message || "Failed to place order. Try again.");
        }
    };

    // ── Step 2: User selects COD ──
    const handleCod = async () => {
        setPaymentMethod("cod");
        setError("");
        try {
            await fetch("/api/payment/cod", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                credentials: "include",
                body: JSON.stringify({ orderId: placedOrderId }),
            });
            setShowPaymentModal(false);
            navigate(`/orders/${placedOrderId}`, { state: { success: true } });
        } catch (err) {
            setError("Failed to place COD order. Try again.");
        }
    };

    // ── Step 3: User selects Online → initiate PayPal → redirect ──
    const handleOnlinePayment = async () => {
        setPaymentMethod("online");
        setError("");
        try {
            const result = await initiatePayment({ orderId: placedOrderId }).unwrap();

            const { payuBaseUrl, payuParams } = result?.data || {};

            if (!payuBaseUrl || !payuParams) {
                setError("Failed to get payment link. Try again.");
                return;
            }

            // ── Build a hidden form and submit to PayU ──
            const form = document.createElement("form");
            form.method = "POST";
            form.action = payuBaseUrl;

            Object.entries(payuParams).forEach(([key, value]) => {
                const input = document.createElement("input");
                input.type = "hidden";
                input.name = key;
                input.value = value;
                form.appendChild(input);
            });

            document.body.appendChild(form);
            form.submit();

        } catch (err) {
            setError(err?.data?.message || "Payment initiation failed. Try again.");
        }
    };

    if (cartLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="w-8 h-8 border-2 border-[#ee7361] border-t-transparent rounded-full animate-spin" />
            </div>
        );
    }

    if (items.length === 0) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center gap-4">
                <p className="text-[15px] text-gray-500 font-medium">Your cart is empty</p>
                <Link to="/"
                    className="px-6 py-2.5 bg-black text-white text-[12px] font-bold
                    uppercase tracking-widest no-underline hover:bg-[#ee7361] transition-colors">
                    Shop Now
                </Link>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <div className="max-w-[1100px] mx-auto px-4 py-10">

                <h1 className="text-[22px] font-black uppercase tracking-[3px] text-[#111] mb-8 m-0">
                    Checkout
                </h1>

                <form onSubmit={handleSubmit}>
                    <div className="flex flex-col lg:flex-row gap-8">

                        {/* ── LEFT — Address ── */}
                        <div className="flex-1 flex flex-col gap-6">
                            <div className="bg-white p-6 border border-gray-100 rounded-md">
                                <h2 className="text-[14px] font-bold uppercase tracking-widest text-[#111] mb-5 m-0">
                                    Shipping Address
                                </h2>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {[
                                        { name: "fullName", label: "Full Name*", span: true },
                                        { name: "phone", label: "Phone Number*", span: false },
                                        { name: "line1", label: "Address Line 1*", span: true },
                                        { name: "line2", label: "Address Line 2", span: true },
                                        { name: "city", label: "City*", span: false },
                                        { name: "state", label: "State*", span: false },
                                        { name: "pincode", label: "Pincode*", span: false },
                                        { name: "country", label: "Country", span: false },
                                        { name: "landmark", label: "Landmark", span: true },
                                    ].map(({ name, label, span }) => (
                                        <div key={name} className={span ? "sm:col-span-2" : ""}>
                                            <label className="text-[11px] font-bold uppercase tracking-wide
                                                text-gray-400 mb-1 block">
                                                {label}
                                            </label>
                                            <input
                                                name={name}
                                                value={address[name]}
                                                onChange={handleChange}
                                                placeholder={label.replace("*", "")}
                                                className="w-full border border-gray-200 rounded px-3 py-2.5
                                                    text-[13px] text-[#111] outline-none
                                                    focus:border-[#ee7361] transition-colors"
                                            />
                                        </div>
                                    ))}
                                    <div>
                                        <label className="text-[11px] font-bold uppercase tracking-wide
                                            text-gray-400 mb-1 block">
                                            Address Type
                                        </label>
                                        <select
                                            name="addressType"
                                            value={address.addressType}
                                            onChange={handleChange}
                                            className="w-full border border-gray-200 rounded px-3 py-2.5
                                                text-[13px] text-[#111] outline-none
                                                focus:border-[#ee7361] transition-colors"
                                        >
                                            <option value="home">Home</option>
                                            <option value="work">Work</option>
                                            <option value="other">Other</option>
                                        </select>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* ── RIGHT — Order Summary ── */}
                        <div className="w-full lg:w-[360px] flex flex-col gap-4">
                            <div className="bg-white p-5 border border-gray-100 rounded-md">
                                <h2 className="text-[14px] font-bold uppercase tracking-widest text-[#111] mb-4 m-0">
                                    Order Summary ({items.length} item{items.length > 1 ? "s" : ""})
                                </h2>
                                <div className="flex flex-col divide-y divide-gray-50">
                                    {items.map((item) => (
                                        <div key={item._id} className="flex items-center gap-3 py-3">
                                            <div className="w-[52px] h-[64px] bg-gray-100 rounded overflow-hidden shrink-0">
                                                {item.imageUrl
                                                    ? <img src={item.imageUrl} alt={item.productName}
                                                        className="w-full h-full object-cover object-top" />
                                                    : <div className="w-full h-full bg-gray-200" />
                                                }
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <p className="text-[12px] font-semibold text-[#111] truncate m-0">
                                                    {item.productName}
                                                </p>
                                                <p className="text-[11px] text-gray-400 m-0">
                                                    {item.size} · {item.colour} · Qty: {item.quantity}
                                                </p>
                                                <p className="text-[12px] font-bold text-[#111] mt-0.5 m-0">
                                                    ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <div className="flex flex-col gap-2 mt-4 pt-4 border-t border-gray-100">
                                    <div className="flex justify-between text-[12px] text-gray-600">
                                        <span>Subtotal</span>
                                        <span>₹{subtotal.toLocaleString("en-IN")}</span>
                                    </div>
                                    {discountAmount > 0 && (
                                        <div className="flex justify-between text-[12px] text-green-600">
                                            <span>Discount</span>
                                            <span>− ₹{discountAmount.toLocaleString("en-IN")}</span>
                                        </div>
                                    )}
                                    <div className="flex justify-between text-[12px] text-gray-600">
                                        <span>Shipping</span>
                                        <span>{shippingCharge === 0 ? "Free" : `₹${shippingCharge}`}</span>
                                    </div>
                                    <div className="flex justify-between text-[14px] font-bold text-[#111]
                                        pt-2 border-t border-gray-100 mt-1">
                                        <span>Total</span>
                                        <span>₹{total.toLocaleString("en-IN")}</span>
                                    </div>
                                </div>
                            </div>

                            {error && !showPaymentModal && (
                                <div className="bg-red-50 border border-red-200 text-red-600
                                    text-[12px] px-4 py-3 rounded">
                                    {error}
                                </div>
                            )}

                            <button
                                type="submit"
                                disabled={isPlacing}
                                className="w-full h-[48px] bg-black text-white text-[13px] font-bold
                                    uppercase tracking-widest border-none cursor-pointer
                                    hover:bg-[#ee7361] transition-colors disabled:opacity-60
                                    disabled:cursor-not-allowed"
                            >
                                {isPlacing ? "Processing..." : "Proceed to Payment"}
                            </button>

                            <Link to="/cart"
                                className="text-center text-[11px] text-gray-400 no-underline
                                    hover:text-[#ee7361] transition-colors">
                                ← Back to Cart
                            </Link>
                        </div>
                    </div>
                </form>
            </div>

            {/* ── Payment Method Modal ── */}
            {showPaymentModal && (
                <>
                    {/* Backdrop */}
                    <div className="fixed inset-0 bg-black/50 z-40" />

                    {/* Modal */}
                    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center px-4">
                        <div className="bg-white w-full max-w-[420px] rounded-t-2xl sm:rounded-2xl
                            shadow-2xl overflow-hidden">

                            {/* Header */}
                            <div className="px-6 pt-6 pb-4 border-b border-gray-100">
                                <h2 className="text-[16px] font-black uppercase tracking-widest
                                    text-[#111] m-0">
                                    Select Payment Method
                                </h2>
                                <p className="text-[12px] text-gray-400 mt-1 m-0">
                                    Total payable: <span className="font-bold text-[#111]">
                                        ₹{total.toLocaleString("en-IN")}
                                    </span>
                                </p>
                            </div>

                            {/* Options */}
                            <div className="px-6 py-5 flex flex-col gap-3">

                                {/* Online Payment */}
                                <button
                                    onClick={handleOnlinePayment}
                                    disabled={isInitiating || paymentMethod === "online"}
                                    className="w-full flex items-center gap-4 p-4 border-2 rounded-xl
                                        cursor-pointer transition-all text-left
                                        border-gray-200 hover:border-[#ee7361] hover:bg-[#fff5f3]
                                        disabled:opacity-60 disabled:cursor-not-allowed
                                        bg-white"
                                >
                                    <div className="w-10 h-10 rounded-full bg-[#fff5f3] flex items-center
                                        justify-center shrink-0">
                                        {isInitiating && paymentMethod === "online" ? (
                                            <div className="w-5 h-5 border-2 border-[#ee7361]
                                                border-t-transparent rounded-full animate-spin" />
                                        ) : (
                                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
                                                stroke="#ee7361" strokeWidth="2" strokeLinecap="round">
                                                <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
                                                <line x1="1" y1="10" x2="23" y2="10" />
                                            </svg>
                                        )}
                                    </div>
                                    <div>
                                        <p className="text-[13px] font-bold text-[#111] m-0">
                                            Pay Online
                                        </p>
                                        <p className="text-[11px] text-gray-400 m-0 mt-0.5">
                                            UPI · Credit / Debit Card · Net Banking · Wallet
                                        </p>
                                    </div>
                                    <svg className="ml-auto shrink-0" width="16" height="16"
                                        viewBox="0 0 24 24" fill="none" stroke="#ccc" strokeWidth="2">
                                        <polyline points="9 18 15 12 9 6" />
                                    </svg>
                                </button>

                                {/* COD */}
                                <button
                                    onClick={handleCod}
                                    disabled={isInitiating || paymentMethod === "cod"}
                                    className="w-full flex items-center gap-4 p-4 border-2 rounded-xl
                                        cursor-pointer transition-all text-left
                                        border-gray-200 hover:border-gray-700 hover:bg-gray-50
                                        disabled:opacity-60 disabled:cursor-not-allowed
                                        bg-white"
                                >
                                    <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center
                                        justify-center shrink-0">
                                        {paymentMethod === "cod" ? (
                                            <div className="w-5 h-5 border-2 border-gray-700
                                                border-t-transparent rounded-full animate-spin" />
                                        ) : (
                                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
                                                stroke="#555" strokeWidth="2" strokeLinecap="round">
                                                <line x1="12" y1="1" x2="12" y2="23" />
                                                <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                                            </svg>
                                        )}
                                    </div>
                                    <div>
                                        <p className="text-[13px] font-bold text-[#111] m-0">
                                            Cash on Delivery
                                        </p>
                                        <p className="text-[11px] text-gray-400 m-0 mt-0.5">
                                            Pay when your order arrives
                                        </p>
                                    </div>
                                    <svg className="ml-auto shrink-0" width="16" height="16"
                                        viewBox="0 0 24 24" fill="none" stroke="#ccc" strokeWidth="2">
                                        <polyline points="9 18 15 12 9 6" />
                                    </svg>
                                </button>

                                {error && (
                                    <div className="bg-red-50 border border-red-200 text-red-600
                                        text-[12px] px-4 py-3 rounded-lg">
                                        {error}
                                    </div>
                                )}
                            </div>

                            {/* Cancel */}
                            <div className="px-6 pb-6">
                                <button
                                    onClick={() => {
                                        setShowPaymentModal(false);
                                        setPaymentMethod("");
                                        setError("");
                                    }}
                                    className="w-full text-[12px] text-gray-400 font-medium
                                        bg-transparent border-none cursor-pointer py-2
                                        hover:text-[#ee7361] transition-colors"
                                >
                                    Cancel
                                </button>
                            </div>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
};

export default CheckoutPage;


