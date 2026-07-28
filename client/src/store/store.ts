import { configureStore } from '@reduxjs/toolkit';
import uiReducer from './slices/uiSlice';
import contentReducer from './slices/contentSlice';
import servicesReducer from './slices/servicesSlice';
import projectsReducer from './slices/projectsSlice';
import testimonialsReducer from './slices/testimonialsSlice';

export const store = configureStore({
  reducer: {
    ui: uiReducer,
    content: contentReducer,
    services: servicesReducer,
    projects: projectsReducer,
    testimonials: testimonialsReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
