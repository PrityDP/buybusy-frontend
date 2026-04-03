import { createSlice, createAsyncThunk, createEntityAdapter, } from "@reduxjs/toolkit";
import axiosInstance from "../../utils/axios";

// const API = import.meta.env.VITE_API_URL;

const productAdapter = createEntityAdapter({
    selectId: (product) => product._id,
});


// ================== THUNK ==================

// FETCH PRODUCTS
export const fetchProductAsync = createAsyncThunk(
    "products/fetch",
    async (params, { rejectWithValue }) => {
        try {
            const res = await axiosInstance.get("/products", { params });
            return res.data;
        } catch (err) {
            return rejectWithValue(err.response?.data?.message);
        }
    }
);

// ================== SLICE ==================

const productSlice = createSlice({
    name: "products",

    initialState: productAdapter.getInitialState({
        loading: false,
        error: null,
        page: 1,
        totalPages: 1,
        filter: {
            search: "",
            category: "",
            maxPrice: "",
        },
    }),

    reducers: {
        setFilter: (state, action) => {
            state.filter = { ...state.filter, ...action.payload };
            state.page = 1; // reset page when filter changes
        },
        setPage: (state, action) => {
            state.page = action.payload;
        },
    },

    extraReducers: (builder) => {
        builder
            .addCase(fetchProductAsync.pending, (state) => {
                state.loading = true;
            })
            .addCase(fetchProductAsync.fulfilled, (state, action) => {
                state.loading = false;
                productAdapter.setAll(state, action.payload.products);
                state.totalPages = action.payload.pages;
            })
            .addCase(fetchProductAsync.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
    },
});

export const { setFilter, setPage } = productSlice.actions;
export const productReducer = productSlice.reducer;
export const { selectAll: selectAllProducts, selectById: selectProductById,
    selectIds: selectProductIds } = productAdapter.getSelectors((state) => state.products);