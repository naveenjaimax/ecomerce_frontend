// import { fetchBaseQuery } from "@reduxjs/toolkit/query/react";
// import { getAuthFromCookie, updateAccessToken } from "../../utils/authCookies";

// const baseUrl = import.meta.env.VITE_BASE_URL;

// const baseQuery = fetchBaseQuery({
//   baseUrl: baseUrl || "http://localhost:3004/api",
//   prepareHeaders: (headers) => {

//     const auth = getAuthFromCookie();
//     console.log(auth, "auth")

//     if (auth?.accessToken) {
//       headers.set("authorization", `Bearer ${auth.accessToken}`);
//     }

//     return headers;
//   }
// });

// export const baseQueryWithReauth = async (args, api, extraOptions) => {

//   let result = await baseQuery(args, api, extraOptions);

//   if (result?.error?.status === 408) {

//     const auth = getAuthFromCookie();

//     if (!auth?.refreshToken) return result;

//     const refreshResult = await baseQuery(
//       {
//         url: "/user/refresh-token",
//         method: "POST",
//         body: { refreshToken: auth.refreshToken }
//       },
//       api,
//       extraOptions
//     );
//     if (refreshResult?.data) {
//       const newToken = refreshResult.data?.data?.accessToken; // ← fix path
//       updateAccessToken(newToken);
//       result = await baseQuery(args, api, extraOptions);
//     }
//   }

//   return result;
// };

import { fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import {
  getAuthFromCookie,
  updateAccessToken,
  updateRefreshToken,
  clearAuthCookie,
} from "../../utils/authCookies";

const baseUrl = import.meta.env.VITE_BASE_URL;

const baseQuery = fetchBaseQuery({
  baseUrl: baseUrl || "http://localhost:3004/api",
  prepareHeaders: (headers) => {
    const auth = getAuthFromCookie();
    if (auth?.accessToken) {
      headers.set("authorization", `Bearer ${auth.accessToken}`);
    }
    return headers;
  },
});

// export const baseQueryWithReauth = async (args, api, extraOptions) => {

//   let result = await baseQuery(args, api, extraOptions);

//   console.log("API result:", result); // ← check what status actually comes back

//   // ── RTK Query returns status as number OR string — check both ──
//   const status = result?.error?.status;
//   const isExpired =
//     status === 408 ||
//     status === "408" ||
//     result?.error?.data?.message === "Token expired";

//   if (isExpired) {
//     console.log("Token expired — attempting refresh...");

//     const auth = getAuthFromCookie();

//     if (!auth?.refreshToken) {
//       console.log("No refresh token found — redirecting to login");
//       clearAuthCookie();
//       window.location.href = "/login";
//       return result;
//     }

//     // ── Call refresh endpoint ──
//     const refreshResult = await baseQuery(
//       {
//         url: "/user/refresh-token",
//         method: "POST",
//         headers: {
//           authorization: `Bearer ${auth.accessToken}`, // ← send expired token
//         },
//         body: { refreshToken: auth.refreshToken },
//       },
//       api,
//       extraOptions
//     );

//     console.log("Refresh result:", refreshResult);

//     if (refreshResult?.data?.data?.accessToken) {
//       const { accessToken, refreshToken } = refreshResult.data.data;

//       updateAccessToken(accessToken);
//       updateRefreshToken(refreshToken); // ← save new refresh token too

//       // ── Retry original request with new token ──
//       result = await baseQuery(args, api, extraOptions);
//     } else {
//       // Refresh failed — force logout
//       console.log("Refresh failed — clearing auth and redirecting");
//       clearAuthCookie();
//       window.location.href = "/login";
//     }
//   }

//   return result;
// };

export const baseQueryWithReauth = async (args, api, extraOptions) => {

  let result = await baseQuery(args, api, extraOptions);

  console.log("API result:", JSON.stringify(result)); // ← see exact structure

  const status = result?.error?.status;
  const message =
    result?.error?.data?.message ||
    result?.error?.data?.error ||   // ← some handlers use "error" key
    result?.error?.data?.msg ||     // ← some use "msg"
    "";

  console.log("status:", status, "message:", message); // ← log both

  const isExpired =
    status === 408 ||
    status === "408" ||
    message === "Token expired" ||
    message?.toLowerCase().includes("token expired") || // ← case insensitive
    message?.toLowerCase().includes("expired");         // ← partial match

  if (isExpired) {
    console.log("Token expired — attempting refresh...");

    const auth = getAuthFromCookie();

    if (!auth?.refreshToken) {
      clearAuthCookie();
      window.location.href = "/login";
      return result;
    }

    const refreshResult = await baseQuery(
      {
        url: "/user/refresh-token",
        method: "POST",
        headers: {
          authorization: `Bearer ${auth.accessToken}`,
        },
        body: { refreshToken: auth.refreshToken },
      },
      api,
      extraOptions
    );

    console.log("Refresh result:", JSON.stringify(refreshResult));

    if (refreshResult?.data?.data?.accessToken) {
      const { accessToken, refreshToken } = refreshResult.data.data;

      updateAccessToken(accessToken);
      updateRefreshToken(refreshToken);

      result = await baseQuery(args, api, extraOptions);
    } else {
      clearAuthCookie();
      window.location.href = "/login";
    }
  }

  return result;
};