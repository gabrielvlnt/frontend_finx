import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { User } from "../types/user";


const initialState: User = {
    name: '',
    email: '',
    isAdmin: false,
    token: ''
}

export const usersSlice = createSlice({
    name: 'users',
    initialState,
    reducers: {
        setUser: (_, action: PayloadAction<User>) => {
            return action.payload
        },
        setLoggedUser: (state, action: PayloadAction<User>) => {
            state.token = action.payload.token
        },
    }
})

export const { setUser, setLoggedUser } = usersSlice.actions
export default usersSlice.reducer