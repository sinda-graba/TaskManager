
import { configureStore } from '@reduxjs/toolkit';

import authReducer from './authSlice';
import taskReducer from './taskSlice';
import categoryReducer from './categorySlice';
import tagReducer from './tagSlice';
import commentReducer from './commentSlice';

export const store = configureStore({
    reducer: {
        auth: authReducer,
        task: taskReducer,
        category: categoryReducer,
        tag: tagReducer,
        comment: commentReducer
    }
});
