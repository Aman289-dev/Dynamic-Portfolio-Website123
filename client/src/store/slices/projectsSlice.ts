import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchProjectsRequest } from '../../services/portfolioService';
import type { ProjectItem } from '../../types';

interface ProjectsState {
  items: ProjectItem[];
  loading: boolean;
  error: string | null;
}

const initialState: ProjectsState = { items: [], loading: false, error: null };

export const fetchProjects = createAsyncThunk('projects/fetchAll', async (category?: string) => {
  return await fetchProjectsRequest(category);
});

const projectsSlice = createSlice({
  name: 'projects',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProjects.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchProjects.fulfilled, (state, action) => { state.loading = false; state.items = action.payload; })
      .addCase(fetchProjects.rejected, (state, action) => { state.loading = false; state.error = action.error.message || 'Failed to load projects'; });
  },
});

export default projectsSlice.reducer;
