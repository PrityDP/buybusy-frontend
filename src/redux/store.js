import { configureStore } from "@reduxjs/toolkit";

import { authReducer } from "./reducers/authSlice";
import { productReducer } from "./reducers/productSlice";
import { cartReducer } from "./reducers/cartSlice";

const store = configureStore({
    reducer: {
        auth: authReducer,
        products: productReducer,
        cart: cartReducer
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: false,
            immutableCheck: false
        })
});

export default store;