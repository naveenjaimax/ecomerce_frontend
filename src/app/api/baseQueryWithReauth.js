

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

  credentials: "include",
  prepareHeaders: (headers) => {
    const auth = getAuthFromCookie();
    if (auth?.accessToken) {
      headers.set("authorization", `Bearer ${auth.accessToken}`);
    }
    return headers;
  },
});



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
    status === 401 ||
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