import { apiSlice } from "../../app/api/apiSlice";

export const productApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({

    getProductsByCategory: builder.query({
      query: (slug) => ({
        url: `/products/category/${slug}`,
        method: "GET",
      }),
    }),

    getProductsBySubCategory: builder.query({
      query: (slug) => ({
        url: `/products/subcategory/${slug}`,
        method: "GET",
      }),
    }),

    getProductDetail: builder.query({
      query: (id) => `/products/product-details/${id}`,
    }),


  }),
});

export const {
  useGetProductsByCategoryQuery,
  useGetProductsBySubCategoryQuery,
  useGetProductDetailQuery
} = productApiSlice;