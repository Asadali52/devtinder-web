import { configureStore } from "@reduxjs/toolkit";
import authSlice from './authSlice';
import feedSlice from './feedSlice';
import connectionSlice from './connectionSlice';
import requestSlice from './requestsSlice';

const appStore = configureStore({
    reducer: {
        user: authSlice,
        feed: feedSlice,
        connection: connectionSlice,
        request: requestSlice
    }
});

export default appStore;