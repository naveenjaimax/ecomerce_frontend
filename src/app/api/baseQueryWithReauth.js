

import { fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import {
  getAuthFromCookie,
  updateAccessToken,
  updateRefreshToken,
  clearAuthCookie,
} from "../../utils/authCookies";

const baseUrl = import.meta.env.VITE_BASE_URL;

const baseQuery = fetchBaseQuery({
  baseUrl: baseUrl,
  credentials: "include"
});



export const baseQueryWithReauth = async (args, api, extraOptions) => {

  let result = await baseQuery(args, api, extraOptions);

  console.log("API result:", JSON.stringify(result));

  const status = result?.error?.status;
  const message =
    result?.error?.data?.message ||
    result?.error?.data?.error ||
    result?.error?.data?.msg ||
    "";

  console.log("status:", status, "message:", message);

  const isExpired =
    status === 401 ||
    status === "408" ||
    message === "Token expired" ||
    message?.toLowerCase().includes("token expired") || // ← case insensitive
    message?.toLowerCase().includes("expired");         // ← partial match

  if (isExpired) {
    console.log("Token expired — attempting refresh...");

    const auth = getAuthFromCookie();
    console.log(auth, "auth?.refreshToken")

    if (!auth?.refreshToken) {
      // clearAuthCookie();
      window.location.href = "/login";
      return result;
    }

    const refreshResult = await baseQuery(
      { url: "/user/refreshToken", method: "POST" },
      api,
      extraOptions
    );


    console.log(refreshResult, 'refreshResult')
    console.log("Refresh result:", refreshResult?.data?.data?.accessToken);

    // Fix the path check
    if (refreshResult?.data?.data?.accessToken) {
      const { accessToken, refreshToken } = refreshResult.data.data;
      updateAccessToken(accessToken);
      updateRefreshToken(refreshToken);
      result = await baseQuery(args, api, extraOptions);
    } else {
      // window.location.href = "/login";
    }


  }

  return result;
};