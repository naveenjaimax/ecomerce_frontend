// pages/PaymentSuccess.jsx
import { useEffect, useState } from "react";
import { useNavigate, Link, useSearchParams } from "react-router-dom";
import { useGetPaymentByOrderIdQuery } from "./Paymentapislice";

const PaymentSuccess = () => {
    const navigate               = useNavigate();
    const [searchParams]         = useSearchParams();
    const [countdown, setCountdown] = useState(5);

    // ── Read orderId from URL → /order/success?orderId=ORD-2026-000010 ──
    const orderId = searchParams.get("orderId");

    // ── Fetch payment + order details ──
    const { data, isLoading } = useGetPaymentByOrderIdQuery(orderId, {
        skip: !orderId,
    });

    const payment   = data?.data;
    const orderData = data?.data?.orderId;  // populated order from backend

    // ── Auto redirect to orders after 5s ──
    useEffect(() => {
        if (countdown === 0) { navigate("/orders"); return; }
        const timer = setTimeout(() => setCountdown(c => c - 1), 1000);
        return () => clearTimeout(timer);
    }, [countdown, navigate]);

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="w-8 h-8 border-2 border-[#ee7361] border-t-transparent
                    rounded-full animate-spin" />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-12">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100
                w-full max-w-[480px] overflow-hidden">

                <div className="h-1.5 bg-green-500 w-full" />

                <div className="p-8 flex flex-col items-center text-center gap-5">

                    {/* Icon */}
                    <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center">
                        <svg width="32" height="32" viewBox="0 0 24 24" fill="none"
                            stroke="#22c55e" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="20 6 9 17 4 12" />
                        </svg>
                    </div>

                    {/* Title */}
                    <div>
                        <h1 className="text-[22px] font-black text-gray-900 m-0 uppercase tracking-wide">
                            Payment Successful!
                        </h1>
                        <p className="text-[13px] text-gray-400 mt-1.5 m-0">
                            Your order has been confirmed and is being processed.
                        </p>
                    </div>

                    {/* Order details from API */}
                    {orderData && (
                        <div className="w-full bg-gray-50 rounded-lg p-4 flex flex-col gap-3 text-left">
                            <div className="flex justify-between items-center">
                                <span className="text-[11px] font-bold uppercase tracking-widest text-gray-400">
                                    Order ID
                                </span>
                                <span className="text-[13px] font-bold text-gray-900">
                                    {orderData.orderId}
                                </span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-[11px] font-bold uppercase tracking-widest text-gray-400">
                                    Amount Paid
                                </span>
                                <span className="text-[13px] font-bold text-green-600">
                                    ₹{orderData.totalAmount?.toLocaleString("en-IN")}
                                </span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-[11px] font-bold uppercase tracking-widest text-gray-400">
                                    Payment Method
                                </span>
                                <span className="text-[13px] font-semibold text-gray-700 capitalize">
                                    {payment?.method === "cod" ? "Cash on Delivery" : "Online Payment"}
                                </span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-[11px] font-bold uppercase tracking-widest text-gray-400">
                                    Status
                                </span>
                                <span className="text-[11px] font-bold uppercase px-2 py-1
                                    rounded-full text-green-600 bg-green-50">
                                    {orderData.status}
                                </span>
                            </div>
                            {orderData.expectedDeliveryAt && (
                                <div className="flex justify-between items-center">
                                    <span className="text-[11px] font-bold uppercase tracking-widest text-gray-400">
                                        Expected Delivery
                                    </span>
                                    <span className="text-[12px] font-semibold text-gray-700">
                                        {new Date(orderData.expectedDeliveryAt).toLocaleDateString("en-IN", {
                                            day: "numeric", month: "short", year: "numeric"
                                        })}
                                    </span>
                                </div>
                            )}
                        </div>
                    )}

                    {/* CTAs */}
                    <div className="w-full flex flex-col gap-2.5 mt-1">
                        <Link to="/orders"
                            className="w-full h-11 bg-black text-white text-[12px] font-bold
                                uppercase tracking-widest no-underline flex items-center
                                justify-center hover:bg-[#ee7361] transition-colors rounded">
                            View My Orders
                        </Link>
                        <Link to="/"
                            className="w-full h-11 border border-gray-200 text-gray-700 text-[12px]
                                font-bold uppercase tracking-widest no-underline flex items-center
                                justify-center hover:border-gray-400 transition-colors rounded">
                            Continue Shopping
                        </Link>
                    </div>

                    <p className="text-[11px] text-gray-400 m-0">
                        Redirecting to orders in{" "}
                        <span className="font-bold text-gray-600">{countdown}s</span>
                    </p>

                </div>
            </div>
        </div>
    );
};

export default PaymentSuccess;