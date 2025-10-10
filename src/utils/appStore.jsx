import { configureStore } from "@reduxjs/toolkit";
import authSlice from './authSlice';

const appStore = configureStore({
    reducer: {
        user: authSlice
    }
});

export default appStore;