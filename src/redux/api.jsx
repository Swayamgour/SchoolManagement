import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const apiSlice = createApi({
    reducerPath: 'api',

    baseQuery: fetchBaseQuery({
        baseUrl: 'https://glow-green.onrender.com/api/auth/',

        prepareHeaders: (headers, { getState }) => {
            const token = null; // later from Redux or AsyncStorage

            if (token) {
                headers.set('Authorization', `Bearer ${token}`);
            }

            return headers;
        },
    }),

    tagTypes: ['Users'],

    endpoints: (builder) => ({
        // ✅ GET API
        getUsers: builder.query({
            query: () => '/users',
            providesTags: ['Users'],
        }),

        // ✅ POST API
        login: builder.mutation({
            query: (body) => ({
                url: 'login',
                method: 'POST',
                body: body,
            }),
            invalidatesTags: ['Users'], // 🔥 auto refetch
        }),
    }),
});

// Hooks export
export const {
    useGetUsersQuery,
    useLoginMutation,
} = apiSlice;