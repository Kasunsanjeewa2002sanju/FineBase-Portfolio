import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

// Mocking the contact submission
export const submitContactRequest = createAsyncThunk(
  'contact/submitRequest',
  async (formData, { rejectWithValue }) => {
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // In a real app, you would use axios:
      // const response = await axios.post('/api/contact', formData);
      // return response.data;
      
      return { success: true, message: 'Message sent successfully!' };
    } catch (error) {
      return rejectWithValue(error.message || 'Something went wrong');
    }
  }
);

const initialState = {
  formData: {
    name: '',
    email: '',
    subject: '',
    message: ''
  },
  submitStatus: 'idle', // 'idle' | 'pending' | 'succeeded' | 'failed'
  error: null
};

const contactSlice = createSlice({
  name: 'contact',
  initialState,
  reducers: {
    updateFormData: (state, action) => {
      state.formData = { ...state.formData, ...action.payload };
    },
    resetForm: (state) => {
      state.formData = initialState.formData;
      state.submitStatus = 'idle';
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(submitContactRequest.pending, (state) => {
        state.submitStatus = 'pending';
      })
      .addCase(submitContactRequest.fulfilled, (state) => {
        state.submitStatus = 'succeeded';
        state.formData = initialState.formData;
      })
      .addCase(submitContactRequest.rejected, (state, action) => {
        state.submitStatus = 'failed';
        state.error = action.payload;
      });
  }
});

export const { updateFormData, resetForm } = contactSlice.actions;
export default contactSlice.reducer;
