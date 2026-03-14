// features/orders/orderApiSlice.js
import { apiSlice } from "../../app/api/apiSlice";
export const orderApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({

    placeOrder: builder.mutation({
      query: (body) => ({
        url: "/orders/place-order",
        method: "POST",
        body, // { shippingAddress, paymentMethod }
      }),
      invalidatesTags: ["Cart"],
    }),

    getMyOrders: builder.query({
      query: ({ page = 1, limit = 10, status } = {}) => ({
        url: "/orders/my",
        params: { page, limit, ...(status && { status }) },
      }),
      providesTags: ["Orders"],
    }),

    getMyOrderById: builder.query({
      query: (id) => `/orders/my/${id}`,
      providesTags: ["Orders"],
    }),

    cancelMyOrder: builder.mutation({
      query: (id) => ({
        url: `/orders/my/${id}/cancel`,
        method: "PATCH",
      }),
      invalidatesTags: ["Orders"],
    }),

    requestReturn: builder.mutation({
      query: (id) => ({
        url: `/orders/my/${id}/return`,
        method: "POST",
      }),
      invalidatesTags: ["Orders"],
    }),

  }),
});

export const {
  usePlaceOrderMutation,
  useGetMyOrdersQuery,
  useGetMyOrderByIdQuery,
  useCancelMyOrderMutation,
  useRequestReturnMutation,
} = orderApiSlice;