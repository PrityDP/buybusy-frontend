import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../utils/axios";

// ================== THUNKS ==================

// Register thunk
export const registerAsyncThunk = createAsyncThunk("auth/register",
    async (data, { rejectWithValue }) => {
        try {
            const res = await axiosInstance.post("/users/register", data);
            return res.data;
        }
        catch (err) {
            return rejectWithValue(err.response?.data?.message);
        }
    }
)

// Login thunk
export const loginAsyncThunk = createAsyncThunk("auth/login",
    async (data, { rejectWithValue }) => {
        try {
            const res = await axiosInstance.post("/users/login", data);
            return res.data.user;
        }
        catch (err) {
            return rejectWithValue(err.response?.data?.message);
        }
    }
);

// Logout thunk
export const logoutAsyncThunk = createAsyncThunk("auth/logout",
    async (_, { rejectWithValue }) => {
        try {
            const res = await axiosInstance.post("/users/logout", {});
        }
        catch (err) {
            return rejectWithValue(err.response?.data?.message);
        }
    }
);

// Get current User Thunk
export const getUserAsyncThunk = createAsyncThunk(
    "auth/getUser",
    async (_, { rejectWithValue }) => {
        try {
            const res = await axiosInstance.get("/users/currentUser");
            return res.data.user;
        } catch (err) {
            return rejectWithValue(null);
        }
    }
);

// Upload profile/ user picture thunk
export const uploadProfilePicAsyncThunk = createAsyncThunk("auth/uploadPic",
    async (formData, { rejectWithValue }) => {
        try {
            const res = await axiosInstance.post("/users/uploadProfilePic", formData, {
                headers: {
                    "Content-Type": "multipart/form-data"
                }
            })
            return res.data.user;
        }
        catch (err) {
            return rejectWithValue(err.response?.data?.message);
        }
    }
)

// ================== SLICE ==================

const authSlice = createSlice({
    name: "auth",
    initialState: {
        user: JSON.parse(localStorage.getItem("user")) || null,
        loading: false,
        error: null,
        isAuthenticated: !!localStorage.getItem("user") // !! means Converts value to boolean
    },

    reducers: {},

    extraReducers: (builder) => {
        builder.addCase(registerAsyncThunk.pending, (state) => {
            state.loading = true;
        })
            .addCase(registerAsyncThunk.fulfilled, (state) => {
                state.loading = false;
            })
            .addCase(registerAsyncThunk.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
            .addCase(loginAsyncThunk.pending, (state, action) => {
                state.loading = true;
            })
            .addCase(loginAsyncThunk.fulfilled, (state, action) => {
                state.loading = false;
                state.user = action.payload;
                state.isAuthenticated = true;

                // store minimal user data
                localStorage.setItem("user", JSON.stringify(action.payload));

            }).addCase(loginAsyncThunk.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
            // LOGOUT
            .addCase(logoutAsyncThunk.fulfilled, (state, action) => {
                state.user = null;
                state.isAuthenticated = false;
                localStorage.removeItem("user");
            })

            // GET USER (IMPORTANT)
            .addCase(getUserAsyncThunk.pending, (state) => {
                state.loading = true;
            })
            .addCase(getUserAsyncThunk.fulfilled, (state, action) => {
                state.loading = false;
                state.user = action.payload;
                state.isAuthenticated = true;
            })
            .addCase(getUserAsyncThunk.rejected, (state) => {
                state.loading = false;
                state.user = null;
                state.isAuthenticated = false;
            })
            .addCase(uploadProfilePicAsyncThunk.fulfilled, (state, action) => {
                state.user = action.payload;
                localStorage.setItem("user", JSON.stringify(action.payload));
            });
    }

})

export const authReducer = authSlice.reducer;
export const authSelector = (state) => state.auth;
