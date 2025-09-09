import { configureStore } from '@reduxjs/toolkit';
import counterReducer from '../features/counterSlice.ts';

const store = configureStore({
  reducer: {
    counter: counterReducer,
  },
});

export default store;

export type RootState = ReturnType<typeof store.getState>;
