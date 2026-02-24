import type { CounterActionTypes } from '../actions/counter.actions';
import {
  INCREMENT,
  DECREMENT,
  INCREMENT_ASYNC_SUCCESS,
  INCREMENT_ASYNC_FAILURE,
} from '../actions/counter.actions';

// State Interface
export interface CounterState {
  count: number;
  loading: boolean;
  error: string | null;
}

// Initial State
const initialState: CounterState = {
  count: 0,
  loading: false,
  error: null,
};

// Reducer
export const counterReducer = (
  state = initialState,
  action: CounterActionTypes
): CounterState => {
  switch (action.type) {
    case INCREMENT:
      return {
        ...state,
        count: state.count + 1,
        error: null,
      };

    case DECREMENT:
      return {
        ...state,
        count: state.count - 1,
        error: null,
      };

    case INCREMENT_ASYNC_SUCCESS:
      return {
        ...state,
        count: state.count + action.payload,
        loading: false,
        error: null,
      };

    case INCREMENT_ASYNC_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.error,
      };

    default:
      return state;
  }
};
