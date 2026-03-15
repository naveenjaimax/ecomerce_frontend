import { apiSlice } from "../../app/api/apiSlice";

export const dashboardApiSlice = apiSlice.injectEndpoints({
    endpoints: (builder) => ({

        getCategrories: builder.query({
            query: () => ({
                url: "/category",
                method: "GET",
            }),
        }),

        searchProducts: builder.query({
            query: (searchTerm) => ({
                url: `/products/search?q=${searchTerm}`,
                method: "GET",
            }),
        }),

        getTopSellers: builder.query({
            query: (limit = 4) => ({
                url: `/products/top-sellers?limit=${limit}`,
                method: "GET",
            }),
            transformResponse: (response) => response,
        }),

        searchByTag: builder.query({
            query: ({ tag, limit = 20 }) => ({
                url: "/products/search-by-tag",
                method: "GET",
                params: { tag, limit },
            }),
            transformResponse: (response) => response,
        }),

    }),
});

export const {
    useGetCategroriesQuery,
    useSearchProductsQuery,
    useGetTopSellersQuery,
    useSearchByTagQuery,
} = dashboardApiSlice;