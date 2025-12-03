import { configureStore } from '@reduxjs/toolkit';
import { placesReducer } from '../reducers';

const store = configureStore({
  reducer: {
    places: placesReducer,
  },
});

export default store;
