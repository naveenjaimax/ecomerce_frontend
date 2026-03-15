// // import { Formik, Form, Field, ErrorMessage } from "formik";
// // import { toFormikValidationSchema } from "zod-formik-adapter";
// // import { registerSchema } from "../../validations/registerSchema";
// // import { useRegisterUserMutation } from "../../features/auth/authApiSlice";
// // import { useState } from "react";
// // import PhoneInput from "react-phone-input-2";
// // import "react-phone-input-2/lib/style.css";
// // import { useNavigate, Link } from "react-router-dom";
// // import { X, Check, Eye, EyeOff, Info } from "lucide-react";
// // import { Phone, Mail } from "lucide-react";


// // const BENEFITS = [
// //   "Easy order tracking",
// //   "Manage return and exchange within 15-days",
// //   "Exclusive deals and additional benefit",
// // ];

// // const GoogleIcon = () => (
// //   <svg width="18" height="18" viewBox="0 0 24 24">
// //     <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
// //     <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
// //     <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" />
// //     <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
// //   </svg>
// // );

// // const inputClass =
// //   "w-full border border-gray-200 rounded-md px-3 py-2.5 text-[13px] text-[#111] outline-none focus:border-[#ee7361] transition-colors placeholder-gray-300 bg-white";

// // const PasswordField = ({ name, placeholder }) => {
// //   const [show, setShow] = useState(false);
// //   return (
// //     <div className="relative">
// //       <Field name={name} type={show ? "text" : "password"} placeholder={placeholder} className={inputClass + " pr-10"} />
// //       <button type="button" onClick={() => setShow((v) => !v)}
// //         className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#ee7361] transition-colors bg-transparent border-none cursor-pointer">
// //         {show ? <EyeOff size={15} /> : <Eye size={15} />}
// //       </button>
// //       <ErrorMessage name={name} component="div" className="text-red-500 text-[11px] mt-1" />
// //     </div>
// //   );
// // };

// // const MethodToggle = ({ value, onChange }) => (
// //   <div className="flex w-full rounded-md overflow-hidden border border-gray-200 mb-1">
// //     {["phone", "email"].map((m) => (
// //       <button
// //         key={m}
// //         type="button"
// //         onClick={() => onChange(m)}
// //         className={`flex-1 flex items-center justify-center gap-1 py-2 text-[12px] font-semibold uppercase tracking-wide transition-colors
// //         ${value === m
// //             ? "bg-[#ee7361] text-white"
// //             : "bg-white text-gray-500 hover:bg-gray-50"
// //           }`}
// //       >
// //         {m === "phone" ? (
// //           <>
// //             <Phone size={14} />
// //             <span>Phone</span>
// //           </>
// //         ) : (
// //           <>
// //             <Mail size={14} />
// //             <span>Email</span>
// //           </>
// //         )}
// //       </button>
// //     ))}
// //   </div>
// // );

// // const PhoneField = ({ setFieldValue }) => (
// //   <div>
// //     <label className="text-[11px] font-bold tracking-widest text-gray-400 uppercase mb-1.5 block">Mobile Number*</label>
// //     <PhoneInput
// //       country={"in"} enableSearch value=""
// //       onChange={(value, data) => {
// //         setFieldValue("phone", value.slice(data.dialCode.length));
// //         setFieldValue("countryCode", Number(data.dialCode));
// //       }}
// //       inputStyle={{ width: "100%", height: "42px", fontSize: "13px", border: "1px solid #e5e7eb", borderRadius: "6px", paddingLeft: "52px" }}
// //       buttonStyle={{ border: "1px solid #e5e7eb", borderRight: "none", borderRadius: "6px 0 0 6px", background: "#fff" }}
// //       containerStyle={{ width: "100%" }}
// //     />
// //     <ErrorMessage name="phone" component="div" className="text-red-500 text-[11px] mt-1" />
// //   </div>
// // );

// // const Terms = () => (
// //   <p className="text-[11px] text-gray-400 leading-relaxed">
// //     By continuing, I agree to the{" "}
// //     <Link to="/terms" className="text-[#ee7361] underline">Terms &amp; Conditions</Link>{" "}&amp;{" "}
// //     <Link to="/privacy" className="text-[#ee7361] underline">Privacy Policy</Link>
// //   </p>
// // );

// // const SubmitBtn = ({ isSubmitting, label, loadingLabel }) => (
// //   <button type="submit" disabled={isSubmitting}
// //     className="w-full bg-[#111] hover:bg-[#222] text-[#ee7361] font-bold tracking-[3px] uppercase text-[13px] py-3 rounded-md transition-colors duration-200 disabled:opacity-60 mt-1">
// //     {isSubmitting ? loadingLabel : label}
// //   </button>
// // );

// // /* ── REGISTER FORM ── */
// // const RegisterForm = ({ onSwitchToLogin }) => {
// //   const [registerUser] = useRegisterUserMutation();
// //   const navigate = useNavigate();
// //   const [method, setMethod] = useState("phone");

// //   return (
// //     <Formik
// //       initialValues={{ name: "", email: "", phone: "", countryCode: 91, password: "", confirmPassword: "" }}
// //       validationSchema={toFormikValidationSchema(registerSchema)}
// //       onSubmit={async (values, { setSubmitting, setStatus }) => {
// //         try {
// //           await registerUser(values).unwrap();
// //           navigate("/verify-otp", { state: { email: values.email, phone: values.phone } });
// //         } catch (err) {
// //           setStatus(err?.data?.message || "Registration failed. Try again.");
// //         }
// //         setSubmitting(false);
// //       }}
// //     >
// //       {({ isSubmitting, setFieldValue, status }) => (
// //         <Form className="flex flex-col gap-3.5">
// //           {status && <div className="bg-red-50 border border-red-200 text-red-600 text-[12px] px-3 py-2 rounded-md">{status}</div>}
// //           <MethodToggle value={method} onChange={setMethod} />
// //           <div>
// //             <Field name="name" placeholder="Full Name" className={inputClass} />
// //             <ErrorMessage name="name" component="div" className="text-red-500 text-[11px] mt-1" />
// //           </div>
// //           <div>
// //             <Field name="email" type="email" placeholder="Email Address" className={inputClass} />
// //             <ErrorMessage name="email" component="div" className="text-red-500 text-[11px] mt-1" />
// //           </div>
// //           {method === "phone" && <PhoneField setFieldValue={setFieldValue} />}
// //           <div>
// //             <div className="flex items-center gap-1.5 mb-1">
// //               <label className="text-[12px] font-medium text-gray-600">Password</label>
// //               <div className="relative group cursor-pointer">
// //                 <Info size={12} className="text-gray-400" />
// //                 <div className="absolute left-0 top-6 w-56 bg-white border border-gray-100 shadow-lg text-[11px] text-gray-600 p-3 rounded-lg opacity-0 group-hover:opacity-100 pointer-events-none transition z-50">
// //                   Password must contain:
// //                   <ul className="list-disc pl-4 mt-1 space-y-1">
// //                     <li>Minimum 8 characters</li><li>One uppercase letter</li>
// //                     <li>One lowercase letter</li><li>One number</li><li>One special character</li>
// //                   </ul>
// //                 </div>
// //               </div>
// //             </div>
// //             <PasswordField name="password" placeholder="Password" />
// //           </div>
// //           <PasswordField name="confirmPassword" placeholder="Confirm Password" />
// //           <Terms />
// //           <SubmitBtn isSubmitting={isSubmitting} label="Create Account" loadingLabel="Creating..." />
// //           <p className="text-center text-[12px] text-gray-500">
// //             Already have an account?{" "}
// //             <button type="button" onClick={onSwitchToLogin} className="text-[#ee7361] font-semibold hover:underline bg-transparent border-none cursor-pointer">Log In</button>
// //           </p>
// //         </Form>
// //       )}
// //     </Formik>
// //   );
// // };

// // /* ── LOGIN FORM ── */
// // const LoginForm = ({ onSwitchToRegister }) => {
// //   const navigate = useNavigate();
// //   const [method, setMethod] = useState("phone");
// //   const [loginType, setLoginType] = useState("otp");

// //   return (
// //     <Formik
// //       initialValues={{ phone: "", countryCode: 91, email: "", password: "" }}
// //       onSubmit={async (values, { setSubmitting, setStatus }) => {
// //         try {
// //           if (loginType === "otp") {
// //             navigate("/verify-otp", { state: { phone: values.phone, email: values.email } });
// //           } else {
// //             navigate("/");
// //           }
// //         } catch (err) {
// //           setStatus(err?.data?.message || "Login failed. Try again.");
// //         }
// //         setSubmitting(false);
// //       }}
// //     >
// //       {({ isSubmitting, setFieldValue, status }) => (
// //         <Form className="flex flex-col gap-3.5">
// //           {status && <div className="bg-red-50 border border-red-200 text-red-600 text-[12px] px-3 py-2 rounded-md">{status}</div>}
// //           <MethodToggle value={method} onChange={setMethod} />
// //           {method === "phone" && <PhoneField setFieldValue={setFieldValue} />}
// //           {method === "email" && (
// //             <div>
// //               <Field name="email" type="email" placeholder="Email Address" className={inputClass} />
// //               <ErrorMessage name="email" component="div" className="text-red-500 text-[11px] mt-1" />
// //             </div>
// //           )}
// //           <div className="flex gap-5 text-[12px]">
// //             {[["otp", "Login with OTP"], ["password", "Login with Password"]].map(([t, label]) => (
// //               <button key={t} type="button" onClick={() => setLoginType(t)}
// //                 className={`font-semibold transition-colors bg-transparent border-none cursor-pointer
// //                   ${loginType === t ? "text-[#ee7361] underline underline-offset-2" : "text-gray-400 hover:text-gray-600"}`}>
// //                 {label}
// //               </button>
// //             ))}
// //           </div>
// //           {loginType === "password" && <PasswordField name="password" placeholder="Password" />}
// //           <Terms />
// //           <SubmitBtn isSubmitting={isSubmitting} label={loginType === "otp" ? "Get OTP" : "Log In"} loadingLabel="Please wait..." />
// //           <p className="text-center text-[12px] text-gray-500">
// //             New here?{" "}
// //             <button type="button" onClick={onSwitchToRegister} className="text-[#ee7361] font-semibold hover:underline bg-transparent border-none cursor-pointer">Create Account</button>
// //           </p>
// //         </Form>
// //       )}
// //     </Formik>
// //   );
// // };

// // /* ── SHARED CARD CONTENT ── */
// // const AuthCardContent = ({ mode, setMode }) => (
// //   <>
// //     <div className="px-8 pt-8 pb-6">
// //       <h2 className="text-center text-[18px] font-bold tracking-widest text-[#ee7361] uppercase mb-1">
// //         {mode === "login" ? "Log In / Sign Up" : "Create Account"}
// //       </h2>
// //       <p className="text-center text-[13px] text-gray-500 mb-5">Join Now for Seamless Shopping Experience</p>
// //       <ul className="flex flex-col gap-2 mb-6">
// //         {BENEFITS.map((b) => (
// //           <li key={b} className="flex items-start gap-2 text-[13px] text-gray-600">
// //             <Check size={14} className="text-[#ee7361] shrink-0 mt-0.5" strokeWidth={3} />
// //             {b}
// //           </li>
// //         ))}
// //       </ul>
// //       {mode === "login"
// //         ? <LoginForm onSwitchToRegister={() => setMode("register")} />
// //         : <RegisterForm onSwitchToLogin={() => setMode("login")} />
// //       }
// //     </div>
// //     <div className="bg-gray-50 px-8 py-5 flex flex-col items-center gap-4 border-t border-gray-100">
// //       <span className="text-[12px] text-gray-400 font-medium">OR</span>
// //       <button type="button"
// //         className="flex items-center gap-3 border border-gray-200 rounded-full px-6 py-2.5 text-[13px] font-medium text-gray-700 hover:border-[#ee7361] hover:text-[#ee7361] transition-colors bg-white shadow-sm w-full justify-center">
// //         <GoogleIcon />
// //         Continue with Google
// //       </button>
// //     </div>
// //   </>
// // );

// // /* ══════════════════════════════════════
// //    MODAL (popup usage)
// // ══════════════════════════════════════ */
// // const AuthModal = ({ onClose = () => { }, defaultMode = "login" }) => {
// //   const [mode, setMode] = useState(defaultMode);
// //   return (
// //     <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/40 backdrop-blur-sm px-4" onClick={onClose}>
// //       <div className="bg-white rounded-xl shadow-2xl w-full max-w-[440px] max-h-[92vh] overflow-y-auto relative" onClick={(e) => e.stopPropagation()}>
// //         <button type="button" onClick={(e) => { e.stopPropagation(); onClose(); }}
// //           className="absolute top-4 right-4 z-[100] text-gray-400 hover:text-[#ee7361] transition-colors bg-transparent border-none cursor-pointer">
// //           <X size={20} />
// //         </button>
// //         <AuthCardContent mode={mode} setMode={setMode} />
// //       </div>
// //     </div>
// //   );
// // };
// // export default AuthModal;

// // /* ══════════════════════════════════════
// //    PAGE (route usage) — X closes with isOpen state
// // ══════════════════════════════════════ */
// // export const AuthPage = ({ defaultMode = "login" }) => {
// //   const [isOpen, setIsOpen] = useState(true);
// //   const [mode, setMode] = useState(defaultMode);

// //   return (
// //     <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-10">
// //       {isOpen ? (
// //         <div style={{ position: "relative", width: "100%", maxWidth: 440 }}>

// //           {/* X — rendered in page scope, completely outside card and form */}
// //           <span
// //             onClick={() => setIsOpen(false)}
// //             style={{
// //               position: "absolute", top: 12, right: 12,
// //               zIndex: 9999, cursor: "pointer",
// //               color: "#9ca3af", lineHeight: 1,
// //               fontSize: 22, userSelect: "none",
// //             }}
// //           >
// //             ✕
// //           </span>

// //           <div className="bg-white rounded-xl shadow-2xl w-full overflow-hidden">
// //             <AuthCardContent mode={mode} setMode={setMode} />
// //           </div>

// //         </div>
// //       ) : (
// //         <div className="text-center text-gray-400 text-sm py-20">
// //           <p>Closed. <a href="/" className="text-[#ee7361] underline">Go Home</a></p>
// //         </div>
// //       )}
// //     </div>
// //   );
// // };

// import { Formik, Form, Field, ErrorMessage } from "formik";
// import { toFormikValidationSchema } from "zod-formik-adapter";
// import { registerSchema } from "../../validations/registerSchema";
// import {
//   useRegisterUserMutation,
//   useLoginUserMutation,
// } from "../../features/auth/authApiSlice";
// import { useState } from "react";
// import PhoneInput from "react-phone-input-2";
// import "react-phone-input-2/lib/style.css";
// import { useNavigate, Link } from "react-router-dom";
// import { X, Check, Eye, EyeOff, Info, Phone, Mail } from "lucide-react";

// const BENEFITS = [
//   "Easy order tracking",
//   "Manage return and exchange within 15-days",
//   "Exclusive deals and additional benefit",
// ];

// const GoogleIcon = () => (
//   <svg width="18" height="18" viewBox="0 0 24 24">
//     <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
//     <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
//     <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" />
//     <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84z" />
//   </svg>
// );

// const inputClass =
//   "w-full border border-gray-200 rounded-md px-3 py-2.5 text-[13px] text-[#111] outline-none focus:border-[#ee7361] transition-colors placeholder-gray-300 bg-white";

// // ── Password Field ────────────────────────────────────────────────────
// const PasswordField = ({ name, placeholder }) => {
//   const [show, setShow] = useState(false);
//   return (
//     <div className="relative">
//       <Field
//         name={name}
//         type={show ? "text" : "password"}
//         placeholder={placeholder}
//         className={inputClass + " pr-10"}
//       />
//       <button
//         type="button"
//         onClick={() => setShow((v) => !v)}
//         className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400
//           hover:text-[#ee7361] transition-colors bg-transparent border-none cursor-pointer"
//       >
//         {show ? <EyeOff size={15} /> : <Eye size={15} />}
//       </button>
//       <ErrorMessage name={name} component="div" className="text-red-500 text-[11px] mt-1" />
//     </div>
//   );
// };

// // ── Method Toggle (Phone / Email) ─────────────────────────────────────
// const MethodToggle = ({ value, onChange }) => (
//   <div className="flex w-full rounded-md overflow-hidden border border-gray-200 mb-1">
//     {["phone", "email"].map((m) => (
//       <button
//         key={m}
//         type="button"
//         onClick={() => onChange(m)}
//         className={`flex-1 flex items-center justify-center gap-1 py-2 text-[12px]
//           font-semibold uppercase tracking-wide transition-colors
//           ${value === m ? "bg-[#ee7361] text-white" : "bg-white text-gray-500 hover:bg-gray-50"}`}
//       >
//         {m === "phone" ? (
//           <><Phone size={14} /><span>Phone</span></>
//         ) : (
//           <><Mail size={14} /><span>Email</span></>
//         )}
//       </button>
//     ))}
//   </div>
// );

// // ── Phone Field ───────────────────────────────────────────────────────
// const PhoneField = ({ setFieldValue }) => (
//   <div>
//     <label className="text-[11px] font-bold tracking-widest text-gray-400 uppercase mb-1.5 block">
//       Mobile Number*
//     </label>
//     <PhoneInput
//       country={"in"}
//       enableSearch
//       value=""
//       onChange={(value, data) => {
//         setFieldValue("phone", value.slice(data.dialCode.length));
//         setFieldValue("countryCode", Number(data.dialCode));
//       }}
//       inputStyle={{
//         width: "100%", height: "42px", fontSize: "13px",
//         border: "1px solid #e5e7eb", borderRadius: "6px", paddingLeft: "52px",
//       }}
//       buttonStyle={{
//         border: "1px solid #e5e7eb", borderRight: "none",
//         borderRadius: "6px 0 0 6px", background: "#fff",
//       }}
//       containerStyle={{ width: "100%" }}
//     />
//     <ErrorMessage name="phone" component="div" className="text-red-500 text-[11px] mt-1" />
//   </div>
// );

// // ── Terms ─────────────────────────────────────────────────────────────
// const Terms = () => (
//   <p className="text-[11px] text-gray-400 leading-relaxed">
//     By continuing, I agree to the{" "}
//     <Link to="/terms" className="text-[#ee7361] underline">Terms &amp; Conditions</Link>{" "}&amp;{" "}
//     <Link to="/privacy" className="text-[#ee7361] underline">Privacy Policy</Link>
//   </p>
// );

// // ── Submit Button ─────────────────────────────────────────────────────
// const SubmitBtn = ({ isSubmitting, label, loadingLabel }) => (
//   <button
//     type="submit"
//     disabled={isSubmitting}
//     className="w-full bg-[#111] hover:bg-[#222] text-[#ee7361] font-bold tracking-[3px]
//       uppercase text-[13px] py-3 rounded-md transition-colors duration-200
//       disabled:opacity-60 mt-1"
//   >
//     {isSubmitting ? loadingLabel : label}
//   </button>
// );

// // ══════════════════════════════════════════════════════════════════════
// // REGISTER FORM
// // ══════════════════════════════════════════════════════════════════════
// const RegisterForm = ({ onSwitchToLogin }) => {
//   const [registerUser] = useRegisterUserMutation();
//   const navigate = useNavigate();
//   const [method, setMethod] = useState("phone");

//   return (
//     <Formik
//       initialValues={{
//         name: "",
//         email: "",
//         phone: "",
//         countryCode: 91,
//         password: "",
//         confirmPassword: "",
//       }}
//       validationSchema={toFormikValidationSchema(registerSchema)}
//       onSubmit={async (values, { setSubmitting, setStatus }) => {
//         try {
//           // ── Always send email + conditionally send phone ──
//           const payload = {
//             name: values.name,
//             email: values.email,         // ← always include
//             password: values.password,
//             confirmPassword: values.confirmPassword,
//             ...(method === "phone" && {
//               phone: values.phone,
//               countryCode: values.countryCode,
//             }),
//           };

//           console.log("Registering with payload:", payload); // ← debug

//           await registerUser(payload).unwrap();

//           navigate("/verify-otp", {
//             state: {
//               phone: values.phone,
//               countryCode: values.countryCode,
//               email: values.email,
//               otpType: "register",
//             },
//           });
//         } catch (err) {
//           setStatus(err?.data?.message || "Registration failed. Try again.");
//         }
//         setSubmitting(false);
//       }}
//     >
//       {({ isSubmitting, setFieldValue, status, errors, touched }) => (
//         <Form className="flex flex-col gap-3.5">

//           {/* API error */}
//           {status && (
//             <div className="bg-red-50 border border-red-200 text-red-600 text-[12px] px-3 py-2 rounded-md">
//               {status}
//             </div>
//           )}

//           {/* ← Show ALL validation errors at top so you can see what's failing */}
//           {Object.keys(errors).length > 0 && Object.keys(touched).length > 0 && (
//             <div className="bg-yellow-50 border border-yellow-200 text-yellow-700 text-[11px] px-3 py-2 rounded-md">
//               {Object.entries(errors).map(([field, msg]) => (
//                 <div key={field}>• {field}: {msg}</div>
//               ))}
//             </div>
//           )}

//           <MethodToggle value={method} onChange={setMethod} />

//           {/* Name */}
//           <div>
//             <Field name="name" placeholder="Full Name" className={inputClass} />
//             <ErrorMessage name="name" component="div" className="text-red-500 text-[11px] mt-1" />
//           </div>

//           {/* Email — always shown */}
//           <div>
//             <Field name="email" type="email" placeholder="Email Address" className={inputClass} />
//             <ErrorMessage name="email" component="div" className="text-red-500 text-[11px] mt-1" />
//           </div>

//           {/* Phone — only if phone method */}
//           {method === "phone" && <PhoneField setFieldValue={setFieldValue} />}

//           {/* Password */}
//           <div>
//             <div className="flex items-center gap-1.5 mb-1">
//               <label className="text-[12px] font-medium text-gray-600">Password</label>
//               <div className="relative group cursor-pointer">
//                 <Info size={12} className="text-gray-400" />
//                 <div className="absolute left-0 top-6 w-56 bg-white border border-gray-100 shadow-lg
//                   text-[11px] text-gray-600 p-3 rounded-lg opacity-0 group-hover:opacity-100
//                   pointer-events-none transition z-50">
//                   Password must contain:
//                   <ul className="list-disc pl-4 mt-1 space-y-1">
//                     <li>Minimum 8 characters</li>
//                     <li>One uppercase letter</li>
//                     <li>One lowercase letter</li>
//                     <li>One number</li>
//                     <li>One special character</li>
//                   </ul>
//                 </div>
//               </div>
//             </div>
//             <PasswordField name="password" placeholder="Password" />
//           </div>

//           <PasswordField name="confirmPassword" placeholder="Confirm Password" />
//           <Terms />

//           <SubmitBtn isSubmitting={isSubmitting} label="Create Account" loadingLabel="Creating..." />

//           <p className="text-center text-[12px] text-gray-500">
//             Already have an account?{" "}
//             <button
//               type="button"
//               onClick={onSwitchToLogin}
//               className="text-[#ee7361] font-semibold hover:underline bg-transparent border-none cursor-pointer"
//             >
//               Log In
//             </button>
//           </p>
//         </Form>
//       )}
//     </Formik>
//   );
// };

// // ══════════════════════════════════════════════════════════════════════
// // LOGIN FORM
// // ══════════════════════════════════════════════════════════════════════
// const LoginForm = ({ onSwitchToRegister }) => {
//   const navigate = useNavigate();
//   const [loginUser] = useLoginUserMutation();

//   return (
//     <Formik
//       initialValues={{ email: "", password: "" }}
//       onSubmit={async (values, { setSubmitting, setStatus }) => {
//         try {
//           await loginUser({
//             email: values.email,
//             password: values.password,
//           }).unwrap();

//           navigate("/");
//         } catch (err) {
//           setStatus(err?.data?.message || "Invalid email or password.");
//         }
//         setSubmitting(false);
//       }}
//     >
//       {({ isSubmitting, status }) => (
//         <Form className="flex flex-col gap-3.5">

//           {status && (
//             <div className="bg-red-50 border border-red-200 text-red-600 text-[12px] px-3 py-2 rounded-md">
//               {status}
//             </div>
//           )}

//           {/* Email */}
//           <div>
//             <Field
//               name="email"
//               type="email"
//               placeholder="Email Address"
//               className={inputClass}
//             />
//             <ErrorMessage name="email" component="div" className="text-red-500 text-[11px] mt-1" />
//           </div>

//           {/* Password */}
//           <PasswordField name="password" placeholder="Password" />

//           {/* Forgot password */}
//           <div className="flex justify-end -mt-1">
//             <Link
//               to="/forgot-password"
//               className="text-[11px] text-[#ee7361] hover:underline no-underline"
//             >
//               Forgot Password?
//             </Link>
//           </div>

//           <Terms />

//           <SubmitBtn isSubmitting={isSubmitting} label="Log In" loadingLabel="Logging in..." />

//           <p className="text-center text-[12px] text-gray-500">
//             New here?{" "}
//             <button
//               type="button"
//               onClick={onSwitchToRegister}
//               className="text-[#ee7361] font-semibold hover:underline bg-transparent border-none cursor-pointer"
//             >
//               Create Account
//             </button>
//           </p>
//         </Form>
//       )}
//     </Formik>
//   );
// };

// // ══════════════════════════════════════════════════════════════════════
// // SHARED CARD CONTENT
// // ══════════════════════════════════════════════════════════════════════
// const AuthCardContent = ({ mode, setMode }) => (
//   <>
//     <div className="px-8 pt-8 pb-6">
//       <h2 className="text-center text-[18px] font-bold tracking-widest text-[#ee7361] uppercase mb-1">
//         {mode === "login" ? "Log In / Sign Up" : "Create Account"}
//       </h2>
//       <p className="text-center text-[13px] text-gray-500 mb-5">
//         Join Now for Seamless Shopping Experience
//       </p>
//       <ul className="flex flex-col gap-2 mb-6">
//         {BENEFITS.map((b) => (
//           <li key={b} className="flex items-start gap-2 text-[13px] text-gray-600">
//             <Check size={14} className="text-[#ee7361] shrink-0 mt-0.5" strokeWidth={3} />
//             {b}
//           </li>
//         ))}
//       </ul>
//       {mode === "login"
//         ? <LoginForm onSwitchToRegister={() => setMode("register")} />
//         : <RegisterForm onSwitchToLogin={() => setMode("login")} />
//       }
//     </div>

//     {/* Google SSO */}
//     <div className="bg-gray-50 px-8 py-5 flex flex-col items-center gap-4 border-t border-gray-100">
//       <span className="text-[12px] text-gray-400 font-medium">OR</span>
//       <button
//         type="button"
//         className="flex items-center gap-3 border border-gray-200 rounded-full px-6 py-2.5
//           text-[13px] font-medium text-gray-700 hover:border-[#ee7361] hover:text-[#ee7361]
//           transition-colors bg-white shadow-sm w-full justify-center"
//       >
//         <GoogleIcon />
//         Continue with Google
//       </button>
//     </div>
//   </>
// );

// // ══════════════════════════════════════════════════════════════════════
// // MODAL
// // ══════════════════════════════════════════════════════════════════════
// const AuthModal = ({ onClose = () => { }, defaultMode = "login" }) => {
//   const [mode, setMode] = useState(defaultMode);
//   return (
//     <div
//       className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/40 backdrop-blur-sm px-4"
//       onClick={onClose}
//     >
//       <div
//         className="bg-white rounded-xl shadow-2xl w-full max-w-[440px] max-h-[92vh] overflow-y-auto relative"
//         onClick={(e) => e.stopPropagation()}
//       >
//         <button
//           type="button"
//           onClick={(e) => { e.stopPropagation(); onClose(); }}
//           className="absolute top-4 right-4 z-[100] text-gray-400 hover:text-[#ee7361]
//             transition-colors bg-transparent border-none cursor-pointer"
//         >
//           <X size={20} />
//         </button>
//         <AuthCardContent mode={mode} setMode={setMode} />
//       </div>
//     </div>
//   );
// };

// export default AuthModal;

// // ══════════════════════════════════════════════════════════════════════
// // PAGE (route usage)
// // ══════════════════════════════════════════════════════════════════════
// export const AuthPage = ({ defaultMode = "login" }) => {
//   const [isOpen, setIsOpen] = useState(true);
//   const [mode, setMode] = useState(defaultMode);
//   const navigate = useNavigate();

//   if (!isOpen) {
//     navigate("/");
//     return null;
//   }

//   return (
//     <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-10">
//       <div style={{ position: "relative", width: "100%", maxWidth: 440 }}>

//         {/* Close button */}
//         <button
//           onClick={() => setIsOpen(false)}
//           className="absolute top-3 right-3 z-[9999] text-gray-400 hover:text-[#ee7361]
//             transition-colors bg-transparent border-none cursor-pointer"
//         >
//           <X size={20} />
//         </button>

//         <div className="bg-white rounded-xl shadow-2xl w-full overflow-hidden">
//           <AuthCardContent mode={mode} setMode={setMode} />
//         </div>

//       </div>
//     </div>
//   );
// };

import { Formik, Form, Field, ErrorMessage } from "formik";
import { toFormikValidationSchema } from "zod-formik-adapter";
import { z } from "zod";
import {
  useRegisterUserMutation,
  useLoginUserMutation,
} from "../../features/auth/authApiSlice";
import { useState } from "react";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import { useNavigate, Link } from "react-router-dom";
import { X, Check, Eye, EyeOff, Info, Phone, Mail } from "lucide-react";

// ── Schemas ───────────────────────────────────────────────────────────
const registerSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email"),
  phone: z.string().min(7, "Valid phone number is required"),
  countryCode: z.number().optional(),
  password: z.string()
    .min(8, "Minimum 8 characters")
    .regex(/[A-Z]/, "One uppercase letter required")
    .regex(/[a-z]/, "One lowercase letter required")
    .regex(/[0-9]/, "One number required")
    .regex(/[^A-Za-z0-9]/, "One special character required"),
  confirmPassword: z.string().min(1, "Please confirm your password"),
}).refine((d) => d.password === d.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
});

// login schema — email or phone + password
const loginSchema = z.object({
  identifier: z.string().min(1, "Email or phone is required"),
  password: z.string().min(1, "Password is required"),
});

const BENEFITS = [
  "Easy order tracking",
  "Manage return and exchange within 15-days",
  "Exclusive deals and additional benefit",
];

const GoogleIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24">
    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" />
    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84z" />
  </svg>
);

const inputClass =
  "w-full border border-gray-200 rounded-md px-3 py-2.5 text-[13px] text-[#111] outline-none focus:border-[#ee7361] transition-colors placeholder-gray-300 bg-white";

// ── Password Field ────────────────────────────────────────────────────
const PasswordField = ({ name, placeholder }) => {
  const [show, setShow] = useState(false);
  return (
    <div className="relative">
      <Field
        name={name}
        type={show ? "text" : "password"}
        placeholder={placeholder}
        className={inputClass + " pr-10"}
      />
      <button type="button" onClick={() => setShow((v) => !v)}
        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400
          hover:text-[#ee7361] transition-colors bg-transparent border-none cursor-pointer">
        {show ? <EyeOff size={15} /> : <Eye size={15} />}
      </button>
      <ErrorMessage name={name} component="div" className="text-red-500 text-[11px] mt-1" />
    </div>
  );
};

// ── Terms ─────────────────────────────────────────────────────────────
const Terms = () => (
  <p className="text-[11px] text-gray-400 leading-relaxed">
    By continuing, I agree to the{" "}
    <Link to="/terms" className="text-[#ee7361] underline">Terms &amp; Conditions</Link>{" "}&amp;{" "}
    <Link to="/privacy" className="text-[#ee7361] underline">Privacy Policy</Link>
  </p>
);

// ── Submit Button ─────────────────────────────────────────────────────
const SubmitBtn = ({ isSubmitting, label, loadingLabel }) => (
  <button type="submit" disabled={isSubmitting}
    className="w-full bg-[#111] hover:bg-[#222] text-[#ee7361] font-bold tracking-[3px]
      uppercase text-[13px] py-3 rounded-md transition-colors duration-200 disabled:opacity-60 mt-1">
    {isSubmitting ? loadingLabel : label}
  </button>
);

// ══════════════════════════════════════════════════════════════════════
// REGISTER FORM — requires name + email + phone + password
// ══════════════════════════════════════════════════════════════════════
const RegisterForm = ({ onSwitchToLogin }) => {
  const [registerUser] = useRegisterUserMutation();
  const navigate = useNavigate();

  return (
    <Formik
      initialValues={{
        name: "",
        email: "",
        phone: "",
        countryCode: 91,
        password: "",
        confirmPassword: "",
      }}
      validationSchema={toFormikValidationSchema(registerSchema)}
      onSubmit={async (values, { setSubmitting, setStatus }) => {
        try {
          const payload = {
            name: values.name,
            email: values.email,
            phone: values.phone,
            countryCode: values.countryCode,
            password: values.password,
            confirmPassword: values.confirmPassword,
          };

          await registerUser(payload).unwrap();

          navigate("/verify-otp", {
            state: {
              email: values.email,
              phone: values.phone,
              otpType: "register",
            },
          });
        } catch (err) {
          setStatus(err?.data?.message || "Registration failed. Try again.");
        }
        setSubmitting(false);
      }}
    >
      {({ isSubmitting, setFieldValue, status }) => (
        <Form className="flex flex-col gap-3.5">

          {status && (
            <div className="bg-red-50 border border-red-200 text-red-600 text-[12px] px-3 py-2 rounded-md">
              {status}
            </div>
          )}

          {/* Name */}
          <div>
            <Field name="name" placeholder="Full Name" className={inputClass} />
            <ErrorMessage name="name" component="div" className="text-red-500 text-[11px] mt-1" />
          </div>

          {/* Email */}
          <div>
            <Field name="email" type="email" placeholder="Email Address" className={inputClass} />
            <ErrorMessage name="email" component="div" className="text-red-500 text-[11px] mt-1" />
          </div>

          {/* Phone — always required for register */}
          <div>
            <label className="text-[11px] font-bold tracking-widest text-gray-400 uppercase mb-1.5 block">
              Mobile Number*
            </label>
            <PhoneInput
              country={"in"}
              enableSearch
              value=""
              onChange={(value, data) => {
                setFieldValue("phone", value.slice(data.dialCode.length));
                setFieldValue("countryCode", Number(data.dialCode));
              }}
              inputStyle={{
                width: "100%", height: "42px", fontSize: "13px",
                border: "1px solid #e5e7eb", borderRadius: "6px", paddingLeft: "52px",
              }}
              buttonStyle={{
                border: "1px solid #e5e7eb", borderRight: "none",
                borderRadius: "6px 0 0 6px", background: "#fff",
              }}
              containerStyle={{ width: "100%" }}
            />
            <ErrorMessage name="phone" component="div" className="text-red-500 text-[11px] mt-1" />
          </div>

          {/* Password */}
          <div>
            <div className="flex items-center gap-1.5 mb-1">
              <label className="text-[12px] font-medium text-gray-600">Password</label>
              <div className="relative group cursor-pointer">
                <Info size={12} className="text-gray-400" />
                <div className="absolute left-0 top-6 w-56 bg-white border border-gray-100 shadow-lg
                  text-[11px] text-gray-600 p-3 rounded-lg opacity-0 group-hover:opacity-100
                  pointer-events-none transition z-50">
                  Password must contain:
                  <ul className="list-disc pl-4 mt-1 space-y-1">
                    <li>Minimum 8 characters</li>
                    <li>One uppercase letter</li>
                    <li>One lowercase letter</li>
                    <li>One number</li>
                    <li>One special character</li>
                  </ul>
                </div>
              </div>
            </div>
            <PasswordField name="password" placeholder="Password" />
          </div>

          <PasswordField name="confirmPassword" placeholder="Confirm Password" />
          <Terms />

          <SubmitBtn isSubmitting={isSubmitting} label="Create Account" loadingLabel="Creating..." />

          <p className="text-center text-[12px] text-gray-500">
            Already have an account?{" "}
            <button type="button" onClick={onSwitchToLogin}
              className="text-[#ee7361] font-semibold hover:underline bg-transparent border-none cursor-pointer">
              Log In
            </button>
          </p>
        </Form>
      )}
    </Formik>
  );
};

// ══════════════════════════════════════════════════════════════════════
// LOGIN FORM — email OR phone + password
// ══════════════════════════════════════════════════════════════════════
const LoginForm = ({ onSwitchToRegister }) => {
  const navigate = useNavigate();
  const [loginUser] = useLoginUserMutation();
  const [method, setMethod] = useState("email"); // "email" | "phone"
  const [phoneVal, setPhoneVal] = useState({ phone: "", countryCode: 91 });

  return (
    <Formik
      initialValues={{ identifier: "", password: "" }}
      validationSchema={toFormikValidationSchema(loginSchema)}
      onSubmit={async (values, { setSubmitting, setStatus }) => {
        try {
          // ── Build payload based on method ──
          const payload =
            method === "email"
              ? { email: values.identifier, password: values.password }
              : { phone: phoneVal.phone, countryCode: phoneVal.countryCode, password: values.password };

          await loginUser(payload).unwrap();
          // slice onQueryStarted handles setCredentials + saveAuthToCookie
          navigate("/");
        } catch (err) {
          setStatus(err?.data?.message || "Invalid credentials.");
        }
        setSubmitting(false);
      }}
    >
      {({ isSubmitting, setFieldValue, status }) => (
        <Form className="flex flex-col gap-3.5">

          {status && (
            <div className="bg-red-50 border border-red-200 text-red-600 text-[12px] px-3 py-2 rounded-md">
              {status}
            </div>
          )}

          {/* Email / Phone toggle */}
          <div className="flex w-full rounded-md overflow-hidden border border-gray-200">
            {["email", "phone"].map((m) => (
              <button key={m} type="button" onClick={() => setMethod(m)}
                className={`flex-1 flex items-center justify-center gap-1 py-2 text-[12px]
                  font-semibold uppercase tracking-wide transition-colors
                  ${method === m ? "bg-[#ee7361] text-white" : "bg-white text-gray-500 hover:bg-gray-50"}`}>
                {m === "phone" ? <><Phone size={14} /><span>Phone</span></> : <><Mail size={14} /><span>Email</span></>}
              </button>
            ))}
          </div>

          {/* Email input */}
          {method === "email" && (
            <div>
              <Field
                name="identifier"
                type="email"
                placeholder="Email Address"
                className={inputClass}
              />
              <ErrorMessage name="identifier" component="div" className="text-red-500 text-[11px] mt-1" />
            </div>
          )}

          {/* Phone input */}
          {method === "phone" && (
            <div>
              <label className="text-[11px] font-bold tracking-widest text-gray-400 uppercase mb-1.5 block">
                Mobile Number*
              </label>
              <PhoneInput
                country={"in"}
                enableSearch
                value=""
                onChange={(value, data) => {
                  const phone = value.slice(data.dialCode.length);
                  setPhoneVal({ phone, countryCode: Number(data.dialCode) });
                  setFieldValue("identifier", phone); // keeps validation happy
                }}
                inputStyle={{
                  width: "100%", height: "42px", fontSize: "13px",
                  border: "1px solid #e5e7eb", borderRadius: "6px", paddingLeft: "52px",
                }}
                buttonStyle={{
                  border: "1px solid #e5e7eb", borderRight: "none",
                  borderRadius: "6px 0 0 6px", background: "#fff",
                }}
                containerStyle={{ width: "100%" }}
              />
              <ErrorMessage name="identifier" component="div" className="text-red-500 text-[11px] mt-1" />
            </div>
          )}

          {/* Password */}
          <PasswordField name="password" placeholder="Password" />

          {/* Forgot password */}
          <div className="flex justify-end -mt-1">
            <Link to="/forgot-password"
              className="text-[11px] text-[#ee7361] hover:underline no-underline">
              Forgot Password?
            </Link>
          </div>

          <Terms />

          <SubmitBtn isSubmitting={isSubmitting} label="Log In" loadingLabel="Logging in..." />

          <p className="text-center text-[12px] text-gray-500">
            New here?{" "}
            <button type="button" onClick={onSwitchToRegister}
              className="text-[#ee7361] font-semibold hover:underline bg-transparent border-none cursor-pointer">
              Create Account
            </button>
          </p>
        </Form>
      )}
    </Formik>
  );
};

// ══════════════════════════════════════════════════════════════════════
// SHARED CARD CONTENT
// ══════════════════════════════════════════════════════════════════════
const AuthCardContent = ({ mode, setMode }) => (
  <>
    <div className="px-8 pt-8 pb-6">
      <h2 className="text-center text-[18px] font-bold tracking-widest text-[#ee7361] uppercase mb-1">
        {mode === "login" ? "Log In" : "Create Account"}
      </h2>
      <p className="text-center text-[13px] text-gray-500 mb-5">
        Join Now for Seamless Shopping Experience
      </p>
      <ul className="flex flex-col gap-2 mb-6">
        {BENEFITS.map((b) => (
          <li key={b} className="flex items-start gap-2 text-[13px] text-gray-600">
            <Check size={14} className="text-[#ee7361] shrink-0 mt-0.5" strokeWidth={3} />
            {b}
          </li>
        ))}
      </ul>
      {mode === "login"
        ? <LoginForm onSwitchToRegister={() => setMode("register")} />
        : <RegisterForm onSwitchToLogin={() => setMode("login")} />
      }
    </div>

    {/* <div className="bg-gray-50 px-8 py-5 flex flex-col items-center gap-4 border-t border-gray-100">
      <span className="text-[12px] text-gray-400 font-medium">OR</span>
      <button type="button"
        className="flex items-center gap-3 border border-gray-200 rounded-full px-6 py-2.5
          text-[13px] font-medium text-gray-700 hover:border-[#ee7361] hover:text-[#ee7361]
          transition-colors bg-white shadow-sm w-full justify-center">
        <GoogleIcon />
        Continue with Google
      </button>
    </div> */}
  </>
);

// ══════════════════════════════════════════════════════════════════════
// MODAL
// ══════════════════════════════════════════════════════════════════════
const AuthModal = ({ onClose = () => {}, defaultMode = "login" }) => {
  const [mode, setMode] = useState(defaultMode);
  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/40 backdrop-blur-sm px-4"
      onClick={onClose}>
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-[440px] max-h-[92vh] overflow-y-auto relative"
        onClick={(e) => e.stopPropagation()}>
        <button type="button" onClick={(e) => { e.stopPropagation(); onClose(); }}
          className="absolute top-4 right-4 z-[100] text-gray-400 hover:text-[#ee7361]
            transition-colors bg-transparent border-none cursor-pointer">
          <X size={20} />
        </button>
        <AuthCardContent mode={mode} setMode={setMode} />
      </div>
    </div>
  );
};

export default AuthModal;

// ══════════════════════════════════════════════════════════════════════
// PAGE (route usage)
// ══════════════════════════════════════════════════════════════════════
export const AuthPage = ({ defaultMode = "login" }) => {
  const [isOpen, setIsOpen] = useState(true);
  const [mode, setMode] = useState(defaultMode);
  const navigate = useNavigate();

  if (!isOpen) {
    navigate("/");
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-10">
      <div style={{ position: "relative", width: "100%", maxWidth: 440 }}>
        <button onClick={() => setIsOpen(false)}
          className="absolute top-3 right-3 z-[9999] text-gray-400 hover:text-[#ee7361]
            transition-colors bg-transparent border-none cursor-pointer">
          <X size={20} />
        </button>
        <div className="bg-white rounded-xl shadow-2xl w-full overflow-hidden">
          <AuthCardContent mode={mode} setMode={setMode} />
        </div>
      </div>
    </div>
  );
};