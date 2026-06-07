// FILE: frontend/src/store/apiSlice.js
// PURPOSE: Redux slice for API connectivity testing

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import apiClient from '../utils/axiosConfig';

/**
 * Async thunk to test backend connection
 * 
 *  Child Explanation:
 * This is a 'task' that our bulletin board can perform.
 * It sends a message to the kitchen (backend) asking
 * "Are you there?" and waits for the answer.
 * 
 *  Technical Explanation:
 * createAsyncThunk automatically generates pending/fulfilled/rejected
 * action types and handles async request lifecycle.
 */
export const testBackendConnection = createAsyncThunk(
  'api/testConnection',  // Action type prefix
  async (_, { rejectWithValue }) => {
    try {
      const response = await apiClient.get('/api/test');
      return response.data;
    } catch (error) {
      return rejectWithValue(error.userMessage || error.message);
    }
  }
);

/**
 * Initial state for the API slice
 */
const initialState = {
  connection: {
    status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
    data: null,
    error: null,
    lastTested: null,
  },
};

/**
 * API Slice - manages API connection state
 */
const apiSlice = createSlice({
  name: 'api',
  initialState,
  reducers: {
    // Reset connection status (for retrying)
    resetConnectionStatus: (state) => {
      state.connection.status = 'idle';
      state.connection.data = null;
      state.connection.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Test connection - pending state
      .addCase(testBackendConnection.pending, (state) => {
        state.connection.status = 'loading';
        state.connection.error = null;
      })
      // Test connection - successful
      .addCase(testBackendConnection.fulfilled, (state, action) => {
        state.connection.status = 'succeeded';
        state.connection.data = action.payload;
        state.connection.lastTested = new Date().toISOString();
      })
      // Test connection - failed
      .addCase(testBackendConnection.rejected, (state, action) => {
        state.connection.status = 'failed';
        state.connection.error = action.payload || 'Connection failed';
      });
  },
});

// Export actions
export const { resetConnectionStatus } = apiSlice.actions;

// Export reducer (will be used in store)
export default apiSlice.reducer;