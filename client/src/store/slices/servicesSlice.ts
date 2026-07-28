import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchServicesRequest } from '../../services/portfolioService';
import type { ServiceItem } from '../../types';

interface ServicesState {
  items: ServiceItem[];
  loading: boolean;
  error: string | null;
}

const initialState: ServicesState = { items: [], loading: false, error: null };

export const fetchServices = createAsyncThunk('services/fetchAll', async () => {
  return await fetchServicesRequest();
});

const servicesSlice = createSlice({
  name: 'services',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchServices.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchServices.fulfilled, (state, action) => { state.loading = false; state.items = action.payload; })
      .addCase(fetchServices.rejected, (state, action) => { state.loading = false; state.error = action.error.message || 'Failed to load services'; });
  },
});

export default servicesSlice.reducer;
