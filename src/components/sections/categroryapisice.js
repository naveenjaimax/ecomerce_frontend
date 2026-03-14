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

    }),


});

export const {
    useGetCategroriesQuery,
    useSearchProductsQuery,

} = dashboardApiSlice;