// import { Formik, Form, Field, ErrorMessage } from "formik";
// import { toFormikValidationSchema } from "zod-formik-adapter";
// import { otpSchema } from "../../validations/otpSchema";

// import {
//   useVerifyOtpMutation,
//   useResendOtpMutation,
// } from "../../features/auth/authApiSlice";

// import { useLocation, useNavigate } from "react-router-dom";
// import { useEffect, useState } from "react";

// const VerifyOtp = () => {
//   const [verifyOtp] = useVerifyOtpMutation();
//   const [resendOtp] = useResendOtpMutation();

//   const location = useLocation();
//   const navigate = useNavigate();

//   const email = location.state?.email;
//   const otpType = location.state?.otpType || "register";

//   const [timer, setTimer] = useState(120);

//   useEffect(() => {
//     if (timer <= 0) return;

//     const interval = setInterval(() => {
//       setTimer((prev) => prev - 1);
//     }, 1000);

//     return () => clearInterval(interval);
//   }, [timer]);

//   const initialValues = {
//     otp: "",
//   };

//   const handleSubmit = async (values, { setSubmitting }) => {
//     try {
//       const payload = {
//         email,
//         otpType,
//         otp: values.otp,
//       };

//       await verifyOtp(payload).unwrap();

//       //   alert("Account verified successfully");

//       //   navigate("/");
//       if (otpType === "forgotPassword") {
//         navigate("/reset-password", {
//           state: { email },
//         });
//       } else {
//         navigate("/", { replace: true });
//       }
//     } catch (err) {
//       console.log(err);
//     }

//     setSubmitting(false);
//   };

//   const handleResend = async () => {
//     try {
//       await resendOtp({ email }).unwrap();

//       alert("OTP resent successfully");

//       setTimer(120);
//     } catch (err) {
//       console.log(err);
//     }
//   };

//   const formatTime = (seconds) => {
//     const m = Math.floor(seconds / 60);
//     const s = seconds % 60;

//     return `${m}:${s < 10 ? "0" + s : s}`;
//   };

//   return (
//     <div className="min-h-[calc(100vh-80px)] bg-bgMain flex items-center justify-center px-4">
//       <div
//         className="
//         w-full
//         max-w-[420px]
//         bg-white
//         border border-borderLight
//         rounded-xl
//         shadow-[0_10px_40px_rgba(0,0,0,0.08)]
//         p-6
//         "
//       >
//         <h2 className="text-2xl font-semibold text-center mb-2">Verify OTP</h2>

//         <p className="text-sm text-textMuted text-center mb-6">
//           Enter the OTP sent to
//           <br />
//           <span className="font-medium text-textPrimary">{email}</span>
//         </p>

//         <Formik
//           initialValues={initialValues}
//           validationSchema={toFormikValidationSchema(otpSchema)}
//           onSubmit={handleSubmit}
//         >
//           {({ isSubmitting }) => (
//             <Form className="space-y-4">
//               {/* OTP INPUT */}
//               <div>
//                 <Field
//                   name="otp"
//                   placeholder="Enter OTP"
//                   className="
//                   w-full
//                   text-center
//                   text-lg
//                   tracking-[0.3em]
//                   border border-borderMedium
//                   rounded
//                   px-3 py-2
//                   "
//                 />

//                 <ErrorMessage
//                   name="otp"
//                   component="div"
//                   className="text-red-500 text-xs mt-1"
//                 />
//               </div>

//               {/* VERIFY BUTTON */}
//               <button
//                 type="submit"
//                 disabled={isSubmitting}
//                 className="
//                 w-full
//                 bg-primary
//                 hover:bg-primaryHover
//                 text-white
//                 py-2
//                 rounded
//                 font-medium
//                 transition
//                 "
//               >
//                 Verify OTP
//               </button>

//               {/* RESEND SECTION */}
//               <div className="text-center text-sm">
//                 {timer > 0 ? (
//                   <span className="text-textMuted">
//                     Resend OTP in {formatTime(timer)}
//                   </span>
//                 ) : (
//                   <button
//                     type="button"
//                     onClick={handleResend}
//                     className="text-primary font-medium hover:underline"
//                   >
//                     Resend OTP
//                   </button>
//                 )}
//               </div>
//             </Form>
//           )}
//         </Formik>
//       </div>
//     </div>
//   );
// };

// export default VerifyOtp;

import { Formik, Form, Field, ErrorMessage } from "formik";
import { toFormikValidationSchema } from "zod-formik-adapter";
import { otpSchema } from "../../validations/otpSchema";
import { useVerifyOtpMutation, useResendOtpMutation } from "../../features/auth/authApiSlice";
import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { X } from "lucide-react";

const BRANDS = [
  "ALLEN SOLLY", "AMERICAN EAGLE", "LOUIS PHILIPPE", "PETER ENGLAND",
  "REEBOK", "SIMON CARTER", "VAN HEUSEN",
];

const MAX_ATTEMPTS = 5;

const VerifyOtp = () => {
  const [verifyOtp] = useVerifyOtpMutation();
  const [resendOtp] = useResendOtpMutation();
  const location    = useLocation();
  const navigate    = useNavigate();

  const email   = location.state?.email;
  const phone   = location.state?.phone;
  const otpType = location.state?.otpType || "register";

  const [timer, setTimer]       = useState(120);
  const [attempts, setAttempts] = useState(MAX_ATTEMPTS);
  const [isOpen, setIsOpen]     = useState(true);

  useEffect(() => {
    if (timer <= 0) return;
    const interval = setInterval(() => setTimer((p) => p - 1), 1000);
    return () => clearInterval(interval);
  }, [timer]);

  const formatTime = (s) => `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, "0")}`;

  const maskedPhone = phone ? `+91 ${phone.slice(0, 4)}${"*".repeat(6)}` : email;

  const handleSubmit = async (values, { setSubmitting, setStatus }) => {
    try {
      await verifyOtp({ email, otpType, otp: values.otp }).unwrap();
      if (otpType === "forgotPassword") {
        navigate("/reset-password", { state: { email } });
      } else {
        navigate("/", { replace: true });
      }
    } catch (err) {
      setAttempts((a) => Math.max(0, a - 1));
      setStatus(err?.data?.message || "Invalid OTP. Try again.");
    }
    setSubmitting(false);
  };

  const handleResend = async () => {
    try {
      await resendOtp({ email }).unwrap();
      setTimer(120);
      setAttempts(MAX_ATTEMPTS);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/40 backdrop-blur-sm px-4"
      onClick={() => setIsOpen(false)}
    >
      {isOpen ? (
        <div
          style={{ position: "relative", width: "100%", maxWidth: 480 }}
          onClick={(e) => e.stopPropagation()}
        >

          {/* X close */}
          <span
            onClick={() => setIsOpen(false)}
            style={{
              position: "absolute", top: 12, right: 12,
              zIndex: 9999, cursor: "pointer",
              color: "#9ca3af", fontSize: 22,
              lineHeight: 1, userSelect: "none",
            }}
          >✕</span>

          {/* Card */}
          <div className="bg-white rounded-xl shadow-2xl w-full overflow-y-auto" style={{ maxHeight: "90vh" }}>

            {/* ── Top white section ── */}
            <div className="px-8 pt-8 pb-6">

              {/* Title */}
              <h2 className="text-center text-[20px] font-bold tracking-widest text-[#ee7361] uppercase mb-2">
                Welcome Back!
              </h2>

              {/* Subtitle */}
              <p className="text-center text-[13px] text-gray-600 mb-1">
                Enter the 6 digit OTP sent via SMS to{" "}
                <span className="font-semibold text-[#111]">{maskedPhone}</span>
              </p>

              {/* Change link */}
              <p className="text-center mb-6">
                <button
                  type="button"
                  onClick={() => navigate(-1)}
                  className="text-[11px] font-bold tracking-widest uppercase underline underline-offset-2
                    text-gray-700 hover:text-[#ee7361] transition-colors bg-transparent border-none cursor-pointer"
                >
                  Change
                </button>
              </p>

              <Formik
                initialValues={{ otp: "" }}
                validationSchema={toFormikValidationSchema(otpSchema)}
                onSubmit={handleSubmit}
              >
                {({ isSubmitting, status }) => (
                  <Form className="flex flex-col gap-4">

                    {/* Mobile number display */}
                    <div>
                      <label className="text-[11px] font-bold tracking-widest text-gray-400 uppercase mb-1.5 block">
                        Mobile Number*
                      </label>
                      <div className="w-full border border-gray-200 rounded-md px-4 py-3 text-[14px] text-[#111] bg-gray-50">
                        {maskedPhone}
                      </div>
                    </div>

                    {/* OTP input */}
                    <div>
                      <label className="text-[11px] font-bold tracking-widest text-gray-400 uppercase mb-1.5 block">
                        One Time Password*
                      </label>
                      <Field
                        name="otp"
                        placeholder=""
                        maxLength={6}
                        className="w-full border border-gray-200 rounded-md px-4 py-3 text-[16px]
                          text-center tracking-[0.4em] text-[#111] outline-none
                          focus:border-[#ee7361] transition-colors bg-white"
                      />
                      <ErrorMessage name="otp" component="div" className="text-red-500 text-[11px] mt-1" />
                    </div>

                    {/* Attempts + error */}
                    {status && (
                      <p className="text-red-500 text-[12px]">{status}</p>
                    )}
                    <p className="text-[12px] text-gray-500 -mt-2">
                      {attempts}/{MAX_ATTEMPTS} OTP attempts remaining
                    </p>

                    {/* Resend timer */}
                    <p className="text-[12px]">
                      {timer > 0 ? (
                        <span className="text-[#ee7361]">
                          Resend OTP in {formatTime(timer)}
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={handleResend}
                          className="text-[#ee7361] font-semibold hover:underline bg-transparent border-none cursor-pointer"
                        >
                          Resend OTP
                        </button>
                      )}
                    </p>

                    {/* Verify button */}
                    <button
                      type="submit"
                      disabled={isSubmitting || attempts === 0}
                      className="w-full bg-[#111] hover:bg-[#222] text-[#ee7361] font-bold
                        tracking-[3px] uppercase text-[13px] py-3 rounded-md
                        transition-colors duration-200 disabled:opacity-60"
                    >
                      {isSubmitting ? "Verifying..." : "Verify"}
                    </button>

                  </Form>
                )}
              </Formik>
            </div>

            {/* ── Bottom grey section — brand logos ── */}
            <div className="bg-gray-50 border-t border-gray-100 px-8 py-6">
              <div className="grid grid-cols-4 gap-x-4 gap-y-4 items-center justify-items-center">
                {BRANDS.map((brand) => (
                  <span key={brand}
                    className="text-[10px] font-black tracking-widest text-gray-700 uppercase text-center leading-tight">
                    {brand}
                  </span>
                ))}
              </div>
            </div>

          </div>
        </div>
      ) : (
        <div className="text-center text-gray-400 text-sm py-20">
          <p>Closed. <a href="/" className="text-[#ee7361] underline">Go Home</a></p>
        </div>
      )}
    </div>
  );
};

export default VerifyOtp;

