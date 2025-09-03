export interface User {
    name: string,
    email: string,
    token: string,
    isAdmin: boolean
}

export interface LoggedUser{
    token: string
}

export interface NewUser {
    name: string,
    email: string,
    password: string,
    confirmPassword: string,
}

export interface CoinData {
    symbol: string,
    name: string,
    price: number,
    change: string,
    history: number[]
}