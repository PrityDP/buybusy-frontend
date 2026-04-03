import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
// import axios from "axios";
import axiosInstance from "../../utils/axios";

// const API = import.meta.env.VITE_API_URL;

// GET
export const getCartAsync = createAsyncThunk("cart/get",
    async (_, { rejectWithValue }) => {
        try {
            const res = await axiosInstance.get(`/cart`);
            return res.data;

        } catch (err) {
            return rejectWithValue(err.response?.data?.message);
        }
    }
)

// POST  - ADD to cart
export const addToCartAsync = createAsyncThunk("cart/add",
    async (data, { rejectWithValue }) => {
        try {
            const res = await axiosInstance.post(`/cart`, data);
            return res.data.cart;

        } catch (err) {
            return rejectWithValue(err.response?.data?.message);
        }
    }
)

// DELETE - Remove item from Cart
export const removeFromCartAsync = createAsyncThunk("cart/remove",
    async (productId, { rejectWithValue }) => {
        try {
            const res = await axiosInstance.delete(`/cart/${productId}`);
            return res.data.cart;
        } catch (err) {
            return rejectWithValue(err.response?.data?.message);
        }
    }
)

// Update - Cart Items 
export const updateCartAsync = createAsyncThunk("cart/update",
    async ({ productId, qty }, { rejectWithValue }) => {
        try {
            const res = await axiosInstance.put(`/cart/${productId}`, { qty });
            return res.data.cart; // return updated cart
        } catch (err) {
            return rejectWithValue(err.response?.data?.message);
        }
    }
);

export const cartSlice = createSlice({
    name: "cart",
    initialState: {
        items: []
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(getCartAsync.pending, (state) => {
                state.loading = true;
            })
            .addCase(getCartAsync.fulfilled, (state, action) => {
                state.loading = false;
                state.items = action.payload.items;
            })
            .addCase(getCartAsync.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
            .addCase(addToCartAsync.fulfilled, (state, action) => {
                state.items = action.payload.items;
            })
            .addCase(removeFromCartAsync.fulfilled, (state, action) => {
                state.items = action.payload.items;
            })
            .addCase(updateCartAsync.fulfilled, (state, action) => {
                state.items = action.payload.items;
            });
    },
});

export const cartReducer = cartSlice.reducer;
export const cartSelector = (state) => state.cart;

// optional selector
export const selectCartItems = (state) => state.cart.items;
