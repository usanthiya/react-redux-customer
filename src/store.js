import { configureStore } from "@reduxjs/toolkit";
import customerReducer from "./slices/customerSlice";

/**
 * by default will be true, devTools: true enables the Redux DevTools Extension in your browser. 
 * if devTools: false , even redux extension enabled in browser, won't be able to see state changes.
 * Usually people write:
    devTools: process.env.NODE_ENV !== "production"
    So DevTools are disabled in production for performance and security.
 */
export const store = configureStore({
    devTools: true,  
    reducer: {
        customers: customerReducer
    }
})