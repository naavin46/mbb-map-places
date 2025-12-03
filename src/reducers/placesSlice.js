import {createSlice, createAsyncThunk} from '@reduxjs/toolkit';
import {getPlacesAutocomplete} from '../services/placesService';

export const fetchAutocompleteSuggestions = createAsyncThunk(
  'places/fetchAutocompleteSuggestions',
  async input => {
    if (!input || input.trim().length === 0) {
      return [];
    }

    await new Promise(resolve => setTimeout(resolve, 300));
    return getPlacesAutocomplete(input);
  },
);

const placesSlice = createSlice({
  name: 'places',
  initialState: {
    suggestions: [],
    searchHistory: [],
    loading: false,
    error: null,
    selectedPlace: null,
  },
  reducers: {
    clearSuggestions: state => {
      state.suggestions = [];
      state.error = null;
    },
    selectPlace: (state, action) => {
      state.selectedPlace = action.payload;
      state.suggestions = [];
      const description = action.payload.description;
      state.searchHistory = [
        description,
        ...state.searchHistory.filter(item => item !== description),
      ];
    },
    clearHistory: state => {
      state.searchHistory = [];
    },
  },
  extraReducers: builder => {
    builder
      .addCase(fetchAutocompleteSuggestions.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAutocompleteSuggestions.fulfilled, (state, action) => {
        state.loading = false;
        state.suggestions = action.payload;
      })
      .addCase(fetchAutocompleteSuggestions.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
        state.suggestions = [];
      });
  },
});

export const {clearSuggestions, selectPlace, clearHistory} =
  placesSlice.actions;
export default placesSlice.reducer;
