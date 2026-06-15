// // import { apiSlice } from "../../app/api/apiSlice";

// // export const paymentApiSlice = apiSlice.injectEndpoints({
// //     endpoints: (builder) => ({

// //         // POST /api/payment/initiate
// //         initiatePayment: builder.mutation({
// //             query: (body) => ({
// //                 url: "/payment/initiate",
// //                 method: "POST",
// //                 body,
// //             }),
// //         }),

// //         // POST /api/payment/cod
// //         createCodOrder: builder.mutation({
// //             query: (body) => ({
// //                 url: "/payment/cod",
// //                 method: "POST",
// //                 body,
// //             }),
// //         }),

// //         // GET /api/payment/verify/:txnid
// //         verifyPaymentStatus: builder.query({
// //             query: (txnid) => `/payment/success/${txnid}`,
// //         }),

// //         // GET /api/payment/:orderId
// //         getPaymentByOrderId: builder.query({
// //             query: (orderId) => `/payment/${orderId}`,
// //         }),

// //     }),
// // });

// // export const {
// //     useInitiatePaymentMutation,
// //     useCreateCodOrderMutation,
// //     useVerifyPaymentStatusQuery,
// //     useGetPaymentByOrderIdQuery,
// // } = paymentApiSlice;

// // payment/Paymentapislice.js
// import { apiSlice } from "../../app/api/apiSlice";

// export const paymentApiSlice = apiSlice.injectEndpoints({
//     endpoints: (builder) => ({

//         // POST /api/payment/initiate
//         initiatePayment: builder.mutation({
//             query: (body) => ({
//                 url: "/payment/initiate",
//                 method: "POST",
//                 body,
//             }),
//         }),

//         // POST /api/payment/success
//         paymentSuccess: builder.mutation({
//             query: (body) => ({
//                 url: "/payment/success",
//                 method: "POST",
//                 body,
//             }),
//         }),

//         // POST /api/payment/failure
//         paymentFailure: builder.mutation({
//             query: (body) => ({
//                 url: "/payment/failure",
//                 method: "POST",
//                 body,
//             }),
//         }),

//         // POST /api/payment/cod
//         createCodOrder: builder.mutation({
//             query: (body) => ({
//                 url: "/payment/cod",
//                 method: "POST",
//                 body,
//             }),
//         }),

//     }),
// });

// export const {
//     useInitiatePaymentMutation,
//     usePaymentSuccessMutation,
//     usePaymentFailureMutation,
//     useCreateCodOrderMutation,
// } = paymentApiSlice;

// payment/Paymentapislice.js
import { apiSlice } from "../../app/api/apiSlice";

export const paymentApiSlice = apiSlice.injectEndpoints({
    endpoints: (builder) => ({

        // POST /api/payment/initiate — user clicks Pay Online
        initiatePayment: builder.mutation({
            query: (body) => ({
                url: "/payment/initiate",
                method: "POST",
                body,
            }),
        }),

        // POST /api/payment/cod — user selects COD
        createCodOrder: builder.mutation({
            query: (body) => ({
                url: "/payment/cod",
                method: "POST",
                body,
            }),
        }),

        // GET /api/payment/:orderId — PaymentSuccess fetches order details
        getPaymentByOrderId: builder.query({
            query: (orderId) => `/payment/${orderId}`,
        }),

    }),
});

export const {
    useInitiatePaymentMutation,
    useCreateCodOrderMutation,
    useGetPaymentByOrderIdQuery,
} = paymentApiSlice;