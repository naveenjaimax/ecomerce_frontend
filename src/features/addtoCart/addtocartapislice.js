// features/cart/cartApiSlice.js
import { apiSlice } from "../../app/api/apiSlice";

export const cartApiSlice = apiSlice.injectEndpoints({
    endpoints: (builder) => ({

        getCart: builder.query({
            query: () => "/cart/get-cart",
            providesTags: ["Cart"],
        }),

        addToCart: builder.mutation({
            query: (body) => ({
                url: "/cart/add-cart",
                method: "POST",
                body, // { productId, variantId, quantity }
            }),
            invalidatesTags: ["Cart"],
        }),

        updateCartItem: builder.mutation({
            query: ({ itemId, quantity }) => ({
                url: "/cart/update",
                method: "PUT",
                body: { itemId, quantity },
            }),
            invalidatesTags: ["Cart"],
        }),

        removeCartItem: builder.mutation({
            query: (itemId) => ({
                url: `/cart/remove/${itemId}`,
                method: "DELETE",
            }),
            invalidatesTags: ["Cart"],
        }),

        clearCart: builder.mutation({
            query: () => ({
                url: "/cart/clear",
                method: "DELETE",
            }),
            invalidatesTags: ["Cart"],
        }),

    }),
});

export const {
    useGetCartQuery,
    useAddToCartMutation,
    useUpdateCartItemMutation,
    useRemoveCartItemMutation,
    useClearCartMutation,
} = cartApiSlice;