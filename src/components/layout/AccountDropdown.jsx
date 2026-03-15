import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { useLogoutUserMutation } from "../../features/auth/authApiSlice";
import { logout } from "../../features/auth/authSlice";

// MUI
import Avatar from "@mui/material/Avatar";
import Divider from "@mui/material/Divider";
import CircularProgress from "@mui/material/CircularProgress";

// MUI Icons
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import HeadsetMicOutlinedIcon from "@mui/icons-material/HeadsetMicOutlined";
import LogoutIcon from "@mui/icons-material/Logout";
import LoginIcon from "@mui/icons-material/Login";
import PersonAddAltIcon from "@mui/icons-material/PersonAddAlt";

const AccountDropdown = ({ user }) => {
  const dispatch   = useDispatch();
  const navigate   = useNavigate();
  const [logoutApi, { isLoading: loggingOut }] = useLogoutUserMutation();

  const handleLogout = async () => {
    try {
      await logoutApi().unwrap();
    } catch (_) {
      // even if API fails, clear local state
    } finally {
      dispatch(logout());
      navigate("/");
    }
  };

  const userName  = user?.user?.name  || user?.name  || "User";
  const userEmail = user?.user?.email || user?.email || "";
  const initials  = userName.split(" ").map(n => n[0]).join("").slice(0, 2).toUpperCase();

  return (
    <div className="absolute right-0 top-8 w-[280px] bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden z-50 animate-fadeIn">

      {!user ? (
        /* ── GUEST ── */
        <>
          {/* Header */}
          <div className="px-5 pt-5 pb-4">
            <p className="text-base font-bold text-gray-900 leading-tight">Welcome!</p>
            <p className="text-xs text-gray-400 mt-0.5">Sign in to access your account & orders</p>
          </div>

          {/* Auth buttons */}
          <div className="px-5 pb-4 flex gap-2">
            <Link to="/login"
              className="flex-1 flex items-center justify-center gap-1.5 border-2 border-[#ee7361] text-[#ee7361] text-xs font-bold py-2.5 rounded-xl hover:bg-[#ee7361] hover:text-white transition-all duration-200 no-underline">
              <LoginIcon sx={{ fontSize: 15 }} /> Login
            </Link>
            <Link to="/register"
              className="flex-1 flex items-center justify-center gap-1.5 bg-[#ee7361] text-white text-xs font-bold py-2.5 rounded-xl hover:bg-[#d9604f] transition-all duration-200 no-underline">
              <PersonAddAltIcon sx={{ fontSize: 15 }} /> Sign Up
            </Link>
          </div>

          <Divider />

          {/* Guest links */}
          <div className="px-3 py-3">
            <Link to="/contact"
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-gray-600 hover:bg-gray-50 hover:text-[#ee7361] transition-all no-underline group">
              <HeadsetMicOutlinedIcon sx={{ fontSize: 18 }} className="text-gray-400 group-hover:text-[#ee7361]" />
              Contact Us
            </Link>
          </div>
        </>
      ) : (
        /* ── AUTH USER ── */
        <>
          {/* User header */}
          <div className="px-5 pt-5 pb-4 flex items-center gap-3">
            <Avatar sx={{ width: 44, height: 44, bgcolor: "#ee7361", fontSize: 16, fontWeight: 700 }}>
              {initials}
            </Avatar>
            <div className="min-w-0">
              <p className="text-sm font-bold text-gray-900 m-0 truncate">{userName}</p>
              {userEmail && <p className="text-[11px] text-gray-400 m-0 truncate">{userEmail}</p>}
            </div>
          </div>

          <Divider />

          {/* Nav links */}
          <div className="px-3 py-3 flex flex-col gap-0.5">
            {[
              { to: "/profile",  icon: <PersonOutlineIcon sx={{ fontSize: 18 }} />,       label: "My Profile" },
              { to: "/orders",   icon: <ShoppingBagOutlinedIcon sx={{ fontSize: 18 }} />, label: "My Orders"  },
              { to: "/wishlist", icon: <FavoriteBorderIcon sx={{ fontSize: 18 }} />,      label: "Wishlist"   },
              { to: "/contact",  icon: <HeadsetMicOutlinedIcon sx={{ fontSize: 18 }} />,  label: "Contact Us" },
            ].map(({ to, icon, label }) => (
              <Link key={to} to={to}
                className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-gray-600 hover:bg-orange-50 hover:text-[#ee7361] transition-all no-underline group">
                <span className="text-gray-400 group-hover:text-[#ee7361] transition-colors">{icon}</span>
                {label}
              </Link>
            ))}
          </div>

          <Divider />

          {/* Logout */}
          <div className="px-3 py-3">
            <button
              onClick={handleLogout}
              disabled={loggingOut}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-red-500 hover:bg-red-50 transition-all cursor-pointer disabled:opacity-50"
            >
              {loggingOut
                ? <CircularProgress size={16} sx={{ color: "#ef4444" }} />
                : <LogoutIcon sx={{ fontSize: 18 }} />
              }
              {loggingOut ? "Logging out..." : "Logout"}
            </button>
          </div>
        </>
      )}

    </div>
  );
};

export default AccountDropdown;