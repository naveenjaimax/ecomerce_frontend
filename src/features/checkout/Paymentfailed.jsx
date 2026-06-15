// pages/PaymentFailed.jsx
import { useSearchParams, Link, useNavigate } from "react-router-dom";

const REASON_MESSAGES = {
    invalid_signature: "Payment verification failed. Please contact support.",
    not_found:         "Payment record not found. Please contact support.",
    server_error:      "A server error occurred. Please try again.",
    cancelled:         "Payment was cancelled by you.",
    order_not_found:   "Order not found. Please contact support.",
    Payment_failed:    "Payment was declined by the bank.",
};

const PaymentFailed = () => {
    const [searchParams] = useSearchParams();
    const navigate        = useNavigate();

    // ── Read reason from URL — PayU already updated DB via backend ──
    const reason  = searchParams.get("reason") || "Payment failed";
    const message = REASON_MESSAGES[reason] ?? decodeURIComponent(reason);

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-12">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100
                w-full max-w-[480px] overflow-hidden">

                <div className="h-1.5 bg-red-500 w-full" />

                <div className="p-8 flex flex-col items-center text-center gap-5">

                    {/* Icon */}
                    <div className="w-16 h-16 rounded-full bg-red-50 flex items-center justify-center">
                        <svg width="32" height="32" viewBox="0 0 24 24" fill="none"
                            stroke="#ef4444" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="12" cy="12" r="10" />
                            <line x1="15" y1="9" x2="9" y2="15" />
                            <line x1="9" y1="9" x2="15" y2="15" />
                        </svg>
                    </div>

                    {/* Title */}
                    <div>
                        <h1 className="text-[22px] font-black text-gray-900 m-0 uppercase tracking-wide">
                            Payment Failed
                        </h1>
                        <p className="text-[13px] text-gray-500 mt-1.5 m-0 leading-relaxed">
                            {message}
                        </p>
                    </div>

                    {/* What to do */}
                    <div className="w-full bg-orange-50 border border-orange-100 rounded-lg p-4 text-left">
                        <p className="text-[12px] font-bold text-orange-700 m-0 mb-2 uppercase tracking-wide">
                            What you can do:
                        </p>
                        <ul className="m-0 p-0 list-none flex flex-col gap-1.5">
                            {[
                                "Check your bank balance and try again",
                                "Try a different payment method",
                                "Contact your bank if money was deducted",
                                "Reach out to our support team",
                            ].map((tip, i) => (
                                <li key={i} className="flex items-start gap-2 text-[12px] text-orange-600">
                                    <span className="mt-0.5 shrink-0">→</span>
                                    <span>{tip}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* CTAs */}
                    <div className="w-full flex flex-col gap-2.5 mt-1">
                        <button
                            onClick={() => navigate("/cart")}
                            className="w-full h-11 bg-black text-white text-[12px] font-bold
                                uppercase tracking-widest border-none cursor-pointer
                                hover:bg-[#ee7361] transition-colors rounded"
                        >
                            Try Again
                        </button>
                        <Link to="/orders"
                            className="w-full h-11 border border-gray-200 text-gray-700 text-[12px]
                                font-bold uppercase tracking-widest no-underline flex items-center
                                justify-center hover:border-gray-400 transition-colors rounded">
                            View My Orders
                        </Link>
                        <Link to="/"
                            className="text-[11px] text-gray-400 no-underline
                                hover:text-[#ee7361] transition-colors">
                            ← Back to Home
                        </Link>
                    </div>

                    <p className="text-[11px] text-gray-400 m-0">
                        If money was deducted, it will be refunded within 5–7 business days.
                    </p>

                </div>
            </div>
        </div>
    );
};

export default PaymentFailed;