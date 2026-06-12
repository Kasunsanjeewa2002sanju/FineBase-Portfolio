import { configureStore } from '@reduxjs/toolkit';
import navigationReducer from './slices/navigationSlice';
import uiReducer from './slices/uiSlice';
import contactReducer from './slices/contactSlice';

export const store = configureStore({
  reducer: {
    navigation: navigationReducer,
    ui: uiReducer,
    contact: contactReducer,
  },
});

export default store;
