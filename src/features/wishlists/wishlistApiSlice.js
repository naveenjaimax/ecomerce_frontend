import { apiSlice } from "../../app/api/apiSlice";

export const wishlistApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({

    getMyWishlist: builder.query({
      query: () => "/wishlist/get-my-wishlist",
      providesTags: ["Wishlist"],
    }),

    checkWishlist: builder.query({
      query: (productId) => `/wishlist/check/${productId}`,
      providesTags: ["Wishlist"],
    }),

    addToWishlist: builder.mutation({
      query: (productId) => ({
        url: `/wishlist/add-to-my-wishlist/${productId}`,
        method: "POST",
      }),
      invalidatesTags: ["Wishlist"],
    }),

    removeFromWishlist: builder.mutation({
      query: (productId) => ({
        url: `/wishlist/delete-get-wishlist/${productId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Wishlist"],
    }),

    clearWishlist: builder.mutation({
      query: () => ({
        url: "/wishlist/clear-wishlist",
        method: "DELETE",
      }),
      invalidatesTags: ["Wishlist"],
    }),

  }),
});

export const {
  useGetMyWishlistQuery,
  useCheckWishlistQuery,
  useAddToWishlistMutation,
  useRemoveFromWishlistMutation,
  useClearWishlistMutation,
} = wishlistApiSlice;