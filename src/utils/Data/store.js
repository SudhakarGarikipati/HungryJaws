// This creates a Redux store, and also automatically configure the Redux DevTools extension 
// so that you can inspect the store while developing.

import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "../Cart/cartSlice"

export const store = configureStore({
    reducer :{
        cart: cartReducer,
    }
});