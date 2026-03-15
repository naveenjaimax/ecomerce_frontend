// // features/orders/orderApiSlice.js
// import { apiSlice } from "../../app/api/apiSlice";
// export const orderApiSlice = apiSlice.injectEndpoints({
//   endpoints: (builder) => ({

//     placeOrder: builder.mutation({
//       query: (body) => ({
//         url: "/orders/place-order",
//         method: "POST",
//         body, // { shippingAddress, paymentMethod }
//       }),
//       invalidatesTags: ["Cart"],
//     }),

//     getMyOrders: builder.query({
//       query: ({ page = 1, limit = 10, status } = {}) => ({
//         url: "/orders/my",
//         params: { page, limit, ...(status && { status }) },
//       }),
//       providesTags: ["Orders"],
//     }),

//     getMyOrderById: builder.query({
//       query: (id) => `/orders/my/${id}`,
//       providesTags: ["Orders"],
//     }),

//     cancelMyOrder: builder.mutation({
//       query: (id) => ({
//         url: `/orders/my/${id}/cancel`,
//         method: "PATCH",
//       }),
//       invalidatesTags: ["Orders"],
//     }),

//     requestReturn: builder.mutation({
//       query: (id) => ({
//         url: `/orders/my/${id}/return`,
//         method: "POST",
//       }),
//       invalidatesTags: ["Orders"],
//     }),

//   }),
// });

// export const {
//   usePlaceOrderMutation,
//   useGetMyOrdersQuery,
//   useGetMyOrderByIdQuery,
//   useCancelMyOrderMutation,
//   useRequestReturnMutation,
// } = orderApiSlice;

// features/orders/orderApiSlice.js
import { apiSlice } from "../../app/api/apiSlice";

export const orderApiSlice = apiSlice.injectEndpoints({
    endpoints: (builder) => ({

        // body: { shippingAddress }
        placeOrder: builder.mutation({
            query: (body) => ({
                url: "/orders/place-order",
                method: "POST",
                body,
            }),
            transformResponse: (response) => response,
            invalidatesTags: ["Cart"],
        }),

        // GET /orders/my-orders?page=&limit=&status=
        getMyOrders: builder.query({
            query: (params = {}) => ({
                url: "/orders/my-orders",
                method: "GET",
                params,
            }),
            transformResponse: (response) => response,
            providesTags: ["Orders"],
        }),

        // GET /orders/my/:id
        getMyOrderById: builder.mutation({   // ← mutation not query
            query: ({ id, orderId }) => ({
                url: `/orders/my/${id}`,
                method: "POST",
                body: { orderId },
            }),
            transformResponse: (response) => response,
        }),
        // PATCH /orders/my/:id/cancel
        cancelMyOrder: builder.mutation({
            query: ({ id, orderId, cancellationReason = "" }) => ({
                url: `/orders/my/${id}/cancel`,
                method: "PATCH",
                body: { orderId, cancellationReason },
            }),
            transformResponse: (response) => response,
            invalidatesTags: ["Orders"],
        }),

        // POST /orders/my/:id/return
        requestReturn: builder.mutation({
            query: ({ id, orderId, returnReason = "" }) => ({
                url: `/orders/my/${id}/return`,
                method: "POST",
                body: { orderId, returnReason },  // ← add orderId
            }),
            transformResponse: (response) => response,
            invalidatesTags: ["Orders"],
        }),

    }),
});

export const {
    usePlaceOrderMutation,
    useGetMyOrdersQuery,
    useGetMyOrderByIdMutation,
    useCancelMyOrderMutation,
    useRequestReturnMutation,
} = orderApiSlice;