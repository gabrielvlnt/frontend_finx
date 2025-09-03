import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { User, NewUser }  from "../types/user";


export const apiSlice = createApi({
    reducerPath: 'api',
    baseQuery: fetchBaseQuery({baseUrl: 'http://127.0.0.1:8080/user'}),
    endpoints: (builder) => {
        return{
            createUser: builder.mutation<User, NewUser>({
                query: newUser => ({
                    url: '/register',
                    method: 'POST',
                    body: newUser
                })
            })
        }
    }
})

export const { useCreateUserMutation } = apiSlice