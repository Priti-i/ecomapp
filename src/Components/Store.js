import { configureStore } from "@reduxjs/toolkit";
import CartSlice from "./Cartslice";

const store = configureStore({
    reducer: {  
        cart: CartSlice, // Fix: Ensure reducer key matches `cart`
       
    },
});

export default store;
