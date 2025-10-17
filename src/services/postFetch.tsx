import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const postApi = createApi({
  reducerPath: "postApi",
  baseQuery: fetchBaseQuery({ baseUrl: "https://pokeapi.co/api/v2/" }),
  endpoints: (builder) => ({
    getPostById: builder.query({
      query: (id) => `posts/${id}`,
    }),
    getPostByName: builder.query({
      query: (name) => `posts/${name}`,
    }),
  }),
});

export const { useGetPostByIdQuery, useGetPostByNameQuery } = postApi;