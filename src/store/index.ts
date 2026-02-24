import { createStore, applyMiddleware, compose } from 'redux';
import { createEpicMiddleware } from 'redux-observable';
import { rootReducer } from '../reducers';
import { rootEpic } from '../epics';
import type { RootState } from '../reducers';
import type { CounterActionTypes } from '../actions';

// Create epic middleware with proper typing
const epicMiddleware = createEpicMiddleware<
  CounterActionTypes,
  CounterActionTypes,
  RootState
>();

// Enable Redux DevTools Extension
declare global {
  interface Window {
    __REDUX_DEVTOOLS_EXTENSION_COMPOSE__?: typeof compose;
  }
}

const composeEnhancers =
  (typeof window !== 'undefined' &&
    window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__) ||
  compose;

// Configure store
export const configureStore = () => {
  const store = createStore(
    rootReducer,
    undefined,
    composeEnhancers(applyMiddleware(epicMiddleware))
  );

  // Run the root epic
  epicMiddleware.run(rootEpic);

  return store;
};

// Store instance
export const store = configureStore();

// Export types
export type AppDispatch = typeof store.dispatch;
export type { RootState };
