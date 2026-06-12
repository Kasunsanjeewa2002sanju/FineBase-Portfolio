import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  loading: false,
  toast: {
    message: '',
    type: 'success', // 'success' | 'error'
    visible: false
  },
  modal: {
    isOpen: false,
    content: null
  }
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    showToast: (state, action) => {
      state.toast = {
        ...action.payload,
        visible: true
      };
    },
    hideToast: (state) => {
      state.toast.visible = false;
    },
    openModal: (state, action) => {
      state.modal = {
        isOpen: true,
        content: action.payload
      };
    },
    closeModal: (state) => {
      state.modal.isOpen = false;
      state.modal.content = null;
    }
  }
});

export const { setLoading, showToast, hideToast, openModal, closeModal } = uiSlice.actions;
export default uiSlice.reducer;
