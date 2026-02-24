import { combineReducers } from 'redux';
import { counterReducer } from './counter.reducer';
import type { CounterState } from './counter.reducer';

// Root State Interface
export interface RootState {
  counter: CounterState;
}

// Root Reducer
export const rootReducer = combineReducers({
  counter: counterReducer,
});
