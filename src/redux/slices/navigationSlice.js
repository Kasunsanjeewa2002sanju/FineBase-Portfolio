import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  activePage: 'home',
  isMenuOpen: false,
};

const navigationSlice = createSlice({
  name: 'navigation',
  initialState,
  reducers: {
    setActivePage: (state, action) => {
      state.activePage = action.payload;
    },
    toggleMenu: (state) => {
      state.isMenuOpen = !state.isMenuOpen;
    },
    closeMenu: (state) => {
      state.isMenuOpen = false;
    },
  },
});

export const { setActivePage, toggleMenu, closeMenu } = navigationSlice.actions;
export default navigationSlice.reducer;
