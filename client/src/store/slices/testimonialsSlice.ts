import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchTestimonialsRequest } from '../../services/portfolioService';
import type { TestimonialItem } from '../../types';

interface TestimonialsState {
  items: TestimonialItem[];
  loading: boolean;
  error: string | null;
}

const initialState: TestimonialsState = { items: [], loading: false, error: null };

export const fetchTestimonials = createAsyncThunk('testimonials/fetchAll', async () => {
  return await fetchTestimonialsRequest();
});

const testimonialsSlice = createSlice({
  name: 'testimonials',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTestimonials.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchTestimonials.fulfilled, (state, action) => { state.loading = false; state.items = action.payload; })
      .addCase(fetchTestimonials.rejected, (state, action) => { state.loading = false; state.error = action.error.message || 'Failed to load testimonials'; });
  },
});

export default testimonialsSlice.reducer;
