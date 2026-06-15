// import { Route, Routes } from "react-router-dom";
// import Dashboard from "./pages/dashboard/Dashboard";
// import ProductPage from "./pages/products/ProductPage";
// import MainLayout from "./components/layout/MainLayout";
// import AuthPage from "./pages/auth/Register"
// import VerifyOtp from "./pages/auth/VerifyOtp";
// import ForgotPassword from "./pages/auth/ForgotPassword";
// import ResetPassword from "./pages/auth/ResetPassword";
// import { useDispatch } from "react-redux";
// import { getAuthFromCookie } from "./utils/authCookies";
// import { setCredentials } from "./features/auth/authSlice";
// import { useEffect } from "react";
// import CategoryPage from "./pages/category/CategoryPage";
// import ProductListPage from "./pages/products/ProductListPage";
// import SearchPage from "./features/search/search";
// import ProductDetail from "./features/products/ProductDetaill";
// import CartPage from "./features/addtoCart/addtocart";
// import WishlistPage from "./features/wishlists/WishlistPage";
// import MyOrdersPage from "./features/orders/orders";
// import OrderDetailPage from "./features/orders/OrderDetailPage";
// import CheckoutPage from "./features/checkout/checkout";

// function App() {
//   const dispatch = useDispatch();

//   useEffect(() => {
//     const auth = getAuthFromCookie();
//     if (auth) {
//       dispatch(setCredentials({ user: auth.user }));
//     }
//   }, []);

//   return (
//     <MainLayout>
//       <Routes>
//         <Route path="/" element={<Dashboard />} />

//         {/* Auth routes — use AuthPage with defaultMode */}
//         <Route path="/register" element={<AuthPage defaultMode="register" />} />
//         <Route path="/login" element={<AuthPage defaultMode="login" />} />

//         <Route path="/verify-otp" element={<VerifyOtp />} />
//         <Route path="/forgot-password" element={<ForgotPassword />} />
//         <Route path="/reset-password" element={<ResetPassword />} />

//         <Route path="/product/:id" element={<ProductDetail />} />
//         <Route path="/cart" element={<CartPage />} />


//         <Route path="/search" element={<SearchPage />} />

//         <Route path="/:slug" element={<CategoryPage />} />
//         <Route path="/products/subcategory/:slug" element={<CategoryPage />} />
//         <Route path="/checkout" element={<CheckoutPage />} />
//         <Route path="/orders" element={<MyOrdersPage />} />
//         <Route path="/orders/:id" element={<OrderDetailPage />} />

//         <Route path="/wishlist" element={<WishlistPage />} />

//       </Routes>
//     </MainLayout>
//   );
// }

// export default App;

import { Route, Routes } from "react-router-dom";
import Dashboard from "./pages/dashboard/Dashboard";
import MainLayout from "./components/layout/MainLayout";
import AuthPage from "./pages/auth/Register";
import VerifyOtp from "./pages/auth/VerifyOtp";
import ForgotPassword from "./pages/auth/ForgotPassword";
import ResetPassword from "./pages/auth/ResetPassword";
import CategoryPage from "./pages/category/CategoryPage";
import SearchPage from "./features/search/search";
import ProductDetail from "./features/products/ProductDetaill";
import CartPage from "./features/addtoCart/addtocart";
import WishlistPage from "./features/wishlists/WishlistPage";
import MyOrdersPage from "./features/orders/orders";
import OrderDetailPage from "./features/orders/OrderDetailPage";
import CheckoutPage from "./features/checkout/checkout";
import { useDispatch } from "react-redux";
import { getAuthFromCookie } from "./utils/authCookies";
import { setCredentials } from "./features/auth/authSlice";
import { useEffect } from "react";
import PaymentSuccess from "./features/checkout/Paymentsuccess";
import PaymentFailed from "./features/checkout/Paymentfailed";

function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    const auth = getAuthFromCookie();
    if (auth) {
      dispatch(setCredentials({ user: auth.user }));
    }
  }, []);

  return (
    <MainLayout>
      <Routes>

        {/* ── Home ── */}
        <Route path="/" element={<Dashboard />} />

        {/* ── Auth ── */}
        <Route path="/register" element={<AuthPage defaultMode="register" />} />
        <Route path="/login" element={<AuthPage defaultMode="login" />} />
        <Route path="/verify-otp" element={<VerifyOtp />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />

        {/* ── Products ── */}
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/products/subcategory/:slug" element={<CategoryPage />} />

        {/* ── Cart / Checkout ── */}
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />

        {/* ── Orders ── */}
        <Route path="/orders" element={<MyOrdersPage />} />
        <Route path="/orders/:id" element={<OrderDetailPage />} />
        <Route path="/order/success" element={<PaymentSuccess />} />
        <Route path="/payment/failed" element={<PaymentFailed />} />
        <Route path="/wishlist" element={<WishlistPage />} />
        <Route path="/search" element={<SearchPage />} />

        {/* ── Category slug — MUST be last, catches everything else ── */}
        <Route path="/:slug" element={<CategoryPage />} />

      </Routes>
    </MainLayout>
  );
}

export default App;