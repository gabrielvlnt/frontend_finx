import { configureStore } from "@reduxjs/toolkit";
import usersReducer from '../services/usersSlice'
import { apiSlice } from "../services/usersApi";


export const store = configureStore({
    reducer: {
        users: usersReducer,
        [apiSlice.reducerPath]: apiSlice.reducer,
    },
    middleware: getDefaultMiddleware => {
        return getDefaultMiddleware().concat(apiSlice.middleware)
    },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
export type AppStore = typeof store
