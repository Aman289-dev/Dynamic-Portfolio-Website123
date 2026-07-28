import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchContentRequest } from '../../services/portfolioService';
import type { SiteContent } from '../../types';

interface ContentState {
  data: SiteContent | null;
  loading: boolean;
  error: string | null;
}

const initialState: ContentState = { data: null, loading: false, error: null };

export const fetchContent = createAsyncThunk('content/fetch', async () => {
  return await fetchContentRequest();
});

const contentSlice = createSlice({
  name: 'content',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchContent.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchContent.fulfilled, (state, action) => { state.loading = false; state.data = action.payload; })
      .addCase(fetchContent.rejected, (state, action) => { state.loading = false; state.error = action.error.message || 'Failed to load content'; });
  },
});

export default contentSlice.reducer;
