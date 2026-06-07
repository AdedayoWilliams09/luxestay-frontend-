// FILE: frontend/src/store/store.js
// PURPOSE: Redux store configuration

import { configureStore } from '@reduxjs/toolkit';
import apiReducer from './apiSlice';

/**
 * Configure Redux store
 * 
 *  Child Explanation:
 * This creates the actual bulletin board (store)
 * and says "this section is for API messages"
 * 
 *  Technical Explanation:
 * configureStore sets up Redux DevTools automatically,
 * adds thunk middleware, and combines reducers.
 */
export const store = configureStore({
  reducer: {
    api: apiReducer,  // Mount api reducer at state.api
  },
  // Enable Redux DevTools in development only
  devTools: import.meta.env.DEV,
});

// Export types for TypeScript (optional, but good practice)
export default store;