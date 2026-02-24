// Action Types
export const INCREMENT = 'counter/INCREMENT';
export const DECREMENT = 'counter/DECREMENT';
export const INCREMENT_ASYNC = 'counter/INCREMENT_ASYNC';
export const INCREMENT_ASYNC_SUCCESS = 'counter/INCREMENT_ASYNC_SUCCESS';
export const INCREMENT_ASYNC_FAILURE = 'counter/INCREMENT_ASYNC_FAILURE';

// Action Interfaces
export interface IncrementAction {
  type: typeof INCREMENT;
}

export interface DecrementAction {
  type: typeof DECREMENT;
}

export interface IncrementAsyncAction {
  type: typeof INCREMENT_ASYNC;
  payload: number;
}

export interface IncrementAsyncSuccessAction {
  type: typeof INCREMENT_ASYNC_SUCCESS;
  payload: number;
}

export interface IncrementAsyncFailureAction {
  type: typeof INCREMENT_ASYNC_FAILURE;
  error: string;
}

// Union Type for all Counter Actions
export type CounterActionTypes =
  | IncrementAction
  | DecrementAction
  | IncrementAsyncAction
  | IncrementAsyncSuccessAction
  | IncrementAsyncFailureAction;

// Action Creators
export const increment = (): IncrementAction => ({
  type: INCREMENT,
});

export const decrement = (): DecrementAction => ({
  type: DECREMENT,
});

export const incrementAsync = (delay: number): IncrementAsyncAction => ({
  type: INCREMENT_ASYNC,
  payload: delay,
});

export const incrementAsyncSuccess = (value: number): IncrementAsyncSuccessAction => ({
  type: INCREMENT_ASYNC_SUCCESS,
  payload: value,
});

export const incrementAsyncFailure = (error: string): IncrementAsyncFailureAction => ({
  type: INCREMENT_ASYNC_FAILURE,
  error,
});
