import { configureStore } from "@reduxjs/toolkit";
import authSlice from './authSlice';
import feedSlice from './feedSlice';

const appStore = configureStore({
    reducer: {
        user: authSlice,
        feed: feedSlice
    }
});

export default appStore;